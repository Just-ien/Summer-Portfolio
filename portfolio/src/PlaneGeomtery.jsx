import React, { useEffect, useRef } from "react";
import * as THREE from "https://unpkg.com/three@0.126.1/build/three.module.js";
import { OrbitControls } from "https://unpkg.com/three@0.126.1/examples/jsm/controls/OrbitControls.js"
import gsap from "gsap";

function PlaneGeometry(props){

    let canvasReference = useRef(null);

    useEffect(() => {

        let animationId;

        let planeTemp = {
            width: 50,
            height: 40,
            widthSegment: 15,
            heightSegment: 15
        }

        let scene = new THREE.Scene();

        let camera = new THREE.PerspectiveCamera(75, canvasReference.current.clientWidth / canvasReference.current.clientHeight, 0.1, 1000);
        camera.position.set(0, 0, 10);

        let renderer = new THREE.WebGLRenderer({alpha: true});
        renderer.setSize(canvasReference.current.clientWidth, canvasReference.current.clientHeight);
        let canvas = renderer.domElement;
        renderer.setClearColor(0xFFFFFF, 0);

        canvasReference.current.appendChild(canvas);

        //create the plane mesh
        let geometry = new THREE.PlaneGeometry(planeTemp.width, planeTemp.height, planeTemp.widthSegment, planeTemp.heightSegment);
        let material = new THREE.MeshPhongMaterial({side:  THREE.DoubleSide, flatShading: true, vertexColors: true});
        let plane = new THREE.Mesh(geometry, material);

        //lightings for phong material reflection
        let light1 = new THREE.DirectionalLight(0xFFFFFF, 1);
        let light2 = new THREE.DirectionalLight(0xFFFFFF, 1);
        light1.position.set(0, 0, 10);
        light2.position.set(0, 0, -10);

        scene.add(plane);
        scene.add(light1);
        scene.add(light2);


        //orbit controls for camera movement
        // let control = new OrbitControls(camera, canvas);

        //edit plane properties
        let { array } = plane.geometry.attributes.position;
        let colors = [];
        let randomValues = [];
        for(let index = 0; index < array.length; index++){

            if(index % 3 == 0){
                const x = array[index];
                const y = array[index + 1];
                const z = array[index + 2];

                array[index] = x + (Math.random() - 2.5);
                array[index + 1] = y + (Math.random() - 2.5);
                array[index + 2] = z + (Math.random() - 2.5);
                colors.push(0.1, 0.5, 1);
            }
            randomValues.push(Math.random() - 2.5);
        }

        //add the randomValues in the plane itself
        plane.geometry.attributes.position.randomValues = randomValues;
        
        //keep track of the original vertex positions
        plane.geometry.attributes.position.originalPositions = array;

        //add vertex colors
        plane.geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(colors), 3));

        //raycaster for user interaction
        let raycaster = new THREE.Raycaster();
        //for tracking mouse coordinates
        let mouse = new THREE.Vector2();

        document.addEventListener("mousemove", event => {
            //set to normalized device coordinates(NDC)
            mouse.x = (event.clientX / canvasReference.current.clientWidth) * 2 - 1;
            mouse.y = -(event.clientY /canvasReference.current.clientHeight) * 2 + 1;

            raycaster.setFromCamera(mouse, camera);

            let obj =  raycaster.intersectObjects(scene.children);

            if(obj.length > 0){
                //do somethin
                obj[0].object.geometry.attributes.color.setX(obj[0].face.a, 0);
                obj[0].object.geometry.attributes.color.setX(obj[0].face.b, 0);
                obj[0].object.geometry.attributes.color.setX(obj[0].face.c, 0);

                obj[0].object.geometry.attributes.color.setY(obj[0].face.a, 1);
                obj[0].object.geometry.attributes.color.setY(obj[0].face.b, 1);
                obj[0].object.geometry.attributes.color.setY(obj[0].face.c, 1);

                obj[0].object.geometry.attributes.color.setZ(obj[0].face.a, 1);
                obj[0].object.geometry.attributes.color.setZ(obj[0].face.b, 1);
                obj[0].object.geometry.attributes.color.setZ(obj[0].face.c, 1);

                obj[0].object.geometry.attributes.color.needsUpdate = true;

                let originalColor = {
                    r: 0.1,
                    g: 0.5,
                    b: 1
                }

                let hoverColor = {
                    r: 0,
                    g: 1,
                    b: 1
                }

                gsap.from(originalColor, {
                    r: hoverColor.r,
                    g: hoverColor.g,
                    b: hoverColor.b,
                    duration: 1,
                    onUpdate: () => {
                        obj[0].object.geometry.attributes.color.setX(obj[0].face.a, originalColor.r);
                        obj[0].object.geometry.attributes.color.setX(obj[0].face.b, originalColor.r);
                        obj[0].object.geometry.attributes.color.setX(obj[0].face.c, originalColor.r);

                        obj[0].object.geometry.attributes.color.setY(obj[0].face.a, originalColor.g);
                        obj[0].object.geometry.attributes.color.setY(obj[0].face.b, originalColor.g);
                        obj[0].object.geometry.attributes.color.setY(obj[0].face.c, originalColor.g);

                        obj[0].object.geometry.attributes.color.setZ(obj[0].face.a, originalColor.b);
                        obj[0].object.geometry.attributes.color.setZ(obj[0].face.b, originalColor.b);
                        obj[0].object.geometry.attributes.color.setZ(obj[0].face.c, originalColor.b);

                        obj[0].object.geometry.attributes.color.needsUpdate = true;
                    }
                })
            }

        });
        let counter = 1;
        function animate(){

            if(props.rotationRef.current && plane){
                if(plane.rotation.x > -1.6){
                    plane.rotation.x-=0.02;
                    light1.position.y+=0.5;
                    camera.position.z-=.1;
                }
            }

            counter += 0.01;
            //animate the vertices
            let { array, randomValues, originalPositions } = plane.geometry.attributes.position;
            for(let index = 0; index < array.length; index+=3){
                //for face a (x)
                array[index] = originalPositions[index] + Math.cos(counter * randomValues[index]) * 0.003;
                //for face b(y)
                array[index + 1] = originalPositions[index + 1] + Math.sin(counter * randomValues[index + 1]) * 0.003;
                
                //then update the positions
                plane.geometry.attributes.position.needsUpdate = true;
            }

            // control.update();
            renderer.render(scene, camera);
            animationId = requestAnimationFrame(animate);
        }


        animate();

        //pass these elements in the container file
        if(plane){
            props.planeRef.current = plane;
        }



        return () => {
            if(canvasReference.current && renderer){
                canvasReference.current.removeChild(canvas);
                cancelAnimationFrame(animationId);
            }
        };

    }, []);


    return(<div ref = {canvasReference} style={{width: window.innerWidth, height: window.innerHeight}} className = "canvas"></div>)

}

export default PlaneGeometry;