import React, { useRef } from "react";
import PlaneGeometry from "./PlaneGeomtery.jsx";
import Container from "./Container.jsx";

function App(){

  let planeRef = useRef(null);
  let rotationRef = useRef(null);

  return(<>
   
    <Container planeRef = {planeRef} rotationRef = {rotationRef}/>
    <PlaneGeometry planeRef = {planeRef} rotationRef = {rotationRef}/>
    
  </>);
}

export default App;