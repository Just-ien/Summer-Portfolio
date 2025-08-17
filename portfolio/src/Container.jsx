import React, { useState } from "react";


function Container(props){

    function showAchievements(){

        if(props.planeRef.current){
            props.rotationRef.current = true;            
        }

        let container = document.querySelector(".container");
        container.style.width = `900px`;
        container.style.height = `600px`;

        let name = document.querySelector(".name").innerText;
        let newName = "";

        let typeId = setInterval(() => {
            if(name.length > 0){
                for(let index = 0; index < name.length - 1; index++){
                    newName+=name[index];
                }
            }
            name = newName;
            document.querySelector(".name").innerText = newName;
            newName = "";
            if(name.length == 0){
                clearInterval(typeId);
                loadContent();
            }
        }, 100)
        
    }

    function loadContent(){
        let container = document.querySelector(".container");
        //clear everything
        container.replaceChildren();
        container.style.overflow = "auto";
        container.style.display = "flex";
        container.style.flexDirection = "column";
        container.style.justifyContent = "space-evenly";
        container.style.aligntItems = "center";


        let title = document.createElement("h1");
        title.style.fontFamily = "Determination";
        title.style.color = "yellow";
        title.innerText = "Achievements this Summer";
        container.appendChild(title);

        let ach1Title = document.createElement("h2");
        ach1Title.innerText = "Javascript 2D Games";
        ach1Title.style.fontFamily = "Determination";
        container.appendChild(ach1Title);

        //game container
        let gameContainer = document.createElement("div");
        gameContainer.style.display = "flex";
        gameContainer.style.width = "900px";
        gameContainer.style.height = "300px";
        gameContainer.style.flexDirection = "row";
        gameContainer.style.justifyContent = "space-evenly";
        gameContainer.style.alignItems = "center";

        //create box
        let box1 = document.createElement("div");
        box1.style.width = "300px";
        box1.style.height = "300px";
        box1.style.border = "1px solid black";
        box1.style.display = "block";

        let box2 = document.createElement("div");
        box2.style.width = "300px";
        box2.style.height = "300px";
        box2.style.border = "1px solid black";
        box2.style.display = "block";

        let vid1 = document.createElement("img");
        vid1.setAttribute("src", "../assets/vid1.gif");
        vid1.style.width = "300px";
        vid1.style.height = "300px";
        box1.appendChild(vid1);

        let vid2 = document.createElement("img");
        vid2.setAttribute("src", "../assets/vid2.gif");
        vid2.style.width = "300px";
        vid2.style.height = "300px";
        box2.appendChild(vid2);

        gameContainer.appendChild(box1);
        gameContainer.appendChild(box2);

        //description
        let ach1Description = document.createElement("p");
        ach1Description.innerText = "I've managed to create simple 2D Games with pure Javascript only!";
        
        container.appendChild(gameContainer);
        container.appendChild(ach1Description);
    }

    
    

    return(<div className = "container">
        <h1 className = "name">Justine Brillantes</h1>
        <p style = {{textDecoration: "underline", fontSize: "1.2em"}}>Summer Achievements</p>
        <button className = "btnView" onClick = {() => showAchievements()}>View</button>
    </div>);

}

export default Container;