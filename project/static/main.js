// The main.js and planet.js were retained from a similar project by Pawandeep Singh, which was done last year.



// Importing libraries for the NeuroTech Project
// Importing the library for the three.js
import * as THREE from 'three';
// Importing the library for orbit control, for the 360 
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
// importing the file for the planetMainMenuScene 
import { planetMainMenuScene } from '/static/planet.js';
// importing the MessageHandler from the static folder 
import MessageHandler from '/static/MessageHandler.js';
// importing the HouseBuilding from the static houses.js 
import { HouseBuilding } from '/static/houses.js';


// This class will be used in building single room such as bedroom with a floor, four walls into the big house.
class Room { // Name of the class 
  // Constructor, Scene, name of the room, position of the room, width and depth. 
  constructor(scene, name, x, z, width, depth, color = 0xd3d3d3) {
    this.scene = scene; // scene 
    this.name = name; // name of the room
    this.x = x;// x position 
    this.z = z; //  z osition 
    this.width = width; //  width
    this.depth = depth;  //  depth 
    this.color = color;  // colour 
    this.wallHeight = 390; // wall height
    this.wallThickness = 10; // wall thinckness 

    // Calling helper methods to construct the rooms with floor and wall
    // Calling floor  Method
    this.buildroomFloor();

    // Calling wall Method 
    this.buildroomWalls();
  }

  //  Method to create floor around the rooms 
  buildroomFloor() {
    const geometry = new THREE.BoxGeometry(this.width, 2, this.depth); // setting up box geometry
    const material = new THREE.MeshStandardMaterial({ color: this.color }); // create the colour material for actual floor 
    const floor = new THREE.Mesh(geometry, material); // Combining the floor and the actual material
    floor.position.set(this.x, 1, this.z); // position sighly above the floor 
    this.scene.add(floor); // adding the floor to the scene 
  }

  // Herem we will be setting Method to create wall around the rooms 

  buildroomWalls() {
    const h = this.wallHeight / 2;
    const t = this.wallThickness;
    const w = this.width;
    const d = this.depth;

    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x888888 });

    const walls = [
      { w: t, h: this.wallHeight, d: d, x: this.x - w / 2, z: this.z }, // Left
      { w: t, h: this.wallHeight, d: d, x: this.x + w / 2, z: this.z }, // Right
      { w: w, h: this.wallHeight, d: t, x: this.x, z: this.z - d / 2 }, // Front
      { w: w, h: this.wallHeight, d: t, x: this.x, z: this.z + d / 2 }  // Back
    ];

    walls.forEach(({ w, h, d, x, z }) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, wallMaterial);
      mesh.position.set(x, h / 2, z);
      this.scene.add(mesh);
    });
  }

 
}


// Setting up the main ThreejsSceneManager
// ThreejsSceneManager will manage everything in the scene, such as scene, camera, ground extra
class ThreejsSceneManager {
  constructor() { // function as class is created 
    // Setting up the renderer for the 3d content 
    // Reference - Google/ Previous project 
    this.renderer = new THREE.WebGLRenderer({ antialias: true, canvas: document.querySelector('#three-canvas') });
    // Here, we are setting up the 3d content, which will be cover whole screen 
    this.renderer.setSize(window.innerWidth, window.innerHeight);



    // Here, we are setting the messagehandler to update the data and receive the data 
    this.messageHandler = new MessageHandler();
    // Here, Passing the scene and rendering it 
    this.planetMainMenuScene = new planetMainMenuScene(this.renderer);



   // Setting up the scene 
    this.HouseScene = new THREE.Scene();
    // setting the background colour which is dark 
    this.HouseScene.background = new THREE.Color(0x0d0d1a);


    //  Here, we will be Setting up the House camera
    this.HouseCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 20000);
    // setting the housecamera position far, which is 6000, 2000, and 4000
    this.HouseCamera.position.set(6000, 2000, 4000);
    // Looking at the center, 0,0,0
    this.HouseCamera.lookAt(0, 0, 0);

    // Enabling for the user game, 360 view, with the camra etc, the usser can zoom in/ zoom out etc 
    this.cityControls360 = new OrbitControls(this.HouseCamera, this.renderer.domElement);






    // Here we setting up the private function, calling the lights and group/
    // This was mainly use to keep the code clean and organise for the teams in NeuroTech.
    this._initHouseLights(); // private function for  the light
    this._initHouseGround(); // private function for the ground 
    // private function for the inputing the house in the scene 
    this._initHouse();

    // Showing the player, first the Main Menu Scene, which is called planet
    this.currentSceneNeuroTech = 'planet';
    // Handing the controls 
    this._settingupUIHouseControls();
    // Handing the animation, between the scenes
    this._settingupHouseResizeHandler();
    this._animation();
  }





  // Here, we will be adding DirectionalLight light 
  _initHouseLights() {
    const HouseDirectionalLight = new THREE.DirectionalLight(0xffffff);
    // Here, we will be setting the position of the light
    HouseDirectionalLight.position.set(3000, 4000, 3000);
    // Adding into out HouseScene
    this.HouseScene.add(HouseDirectionalLight);



    // Setting up the ambLight
    const ambLight = new THREE.AmbientLight(0x808080, 2);
    // adding into the HouseScene
    this.HouseScene.add(ambLight);
  }


  // Here, we will be setting the ground of the house(platform)
  _initHouseGround() {
    // Setting the radius of the circle which is 900
  const radius = 900; 

  // Setting up the ground mesh 
  // Reference - Google 
  this.ground = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 100004), // setting the 64 segmnents using teh CircleGeometry
    new THREE.MeshStandardMaterial({
      color: 0x555555,      // Colour grey
      roughness: 0.8,  // rougnesss 0.8
      metalness: 0.3 // rougnesss 0.8
    }) 
  );

  this.ground.rotation.x = -Math.PI / 2;

  this.HouseScene.add(this.ground); // Adding into our house scene 
}



 _initHouse() {
    try {
      const houseBuilder = new HouseBuilding(this.HouseScene);
      houseBuilder.buildAllHouses();
    } catch (error) {
      console.error('Error creating houses:' );
    }
  }















// Function for Scene Switching
// Whenever Player click on the button, an event will happen
  _settingupUIHouseControls() {
    document.getElementById('zoom-to-city-button')?.addEventListener('click', () => { 
      this.currentSceneNeuroTech = 'city'; // setting the current scene to city( the project last year being used) 
      this._Smooting_zoom_House(this.HouseCamera, new THREE.Vector3(1200, 800, 1200), new THREE.Vector3(0, 0, 0));

      document.getElementById('planet-controls').style.display = 'none';

      // Displaying  city-controls and hiding the planet-controls
      document.getElementById('city-controls').style.display = 'block';
    });



   // Back to 2 second page
    document.getElementById('zoom-to-planet-button')?.addEventListener('click', () => { // when click on button
      this.currentSceneNeuroTech = 'planet';// setting the current scene to planet
      this._Smooting_zoom_House(this.planetMainMenuScene.getCamera(), new THREE.Vector3(100, 4000, 3000), new THREE.Vector3(0, 0, 0));
      document.getElementById('city-controls').style.display = 'none';

      // Displaying  city-controls and hiding the planet-controls
      document.getElementById('planet-controls').style.display = 'block';
    });


    // reseting all of the events in the scene 
    document.getElementById('reset-button')?.addEventListener('click', () => {
      resetEffectsCity(this.HouseScene); 
    });
  }




  //
  _settingupHouseResizeHandler() {
    window.addEventListener('resize', () => {
      const camera = this.currentSceneNeuroTech === 'planet' ? this.planetMainMenuScene.getCamera() : this.HouseCamera;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }








  // _Smooting_zoom_House function being used to other scene, with different camera position and certain delay 
  _Smooting_zoom_House(camera, maintargetPositions, targetLookAt, duration = 1.5) { // setting the paramaters inside function, which camera, target psoition, target look at and actuall duration
    
   // Here, with startingPosition variable, this will help in  capturing the first positions or the starting position 
    const startingPosition = new THREE.Vector3().copy(camera.position);
    // Setting  start  look  at,  on  0,0,0
    const startLooking = new THREE.Vector3(0, 0, 0);

      // Initialize to track the elapsed time 
    const clock = new THREE.Clock();
    const animateZoom = () => {
      // getting the number of second passed, since the actual animation started 
      const elapsedTime = clock.getElapsedTime();
      const t = Math.min(elapsedTime / duration, 1);
      
      camera.position.lerpVectors(startingPosition, maintargetPositions, t);// move camera based on the time target position

       // change the camera’s look direction based on the target 
      camera.lookAt(startLooking.lerp(targetLookAt, t));
      // Here, we just using the if statment in saying if animation isn’t finished yet, run this function again
      if (t < 1) requestAnimationFrame(animateZoom);
    };
     // Start the animatiomZoom
    animateZoom();
  }

  


  
  
  
  
  
  
  
  // Main render loop for continuously updating and drawing the scene
  // To make it interactive for planet scene 
  _animation() { // defining the function  
    const animateLooping = () => { // loop which will be running repeatedly
      requestAnimationFrame(animateLooping);

      if (this.currentSceneNeuroTech === 'planet') { // if  in planet (MainMenu scne)
        this.planetMainMenuScene.getControls().update(); // Update the controls 
        this.renderer.render(this.planetMainMenuScene.getScene(), this.planetMainMenuScene.getCamera());

        // Draw the planet scene using its camera — this makes the 3D image
      } else {
        
        this.cityControls360.update();
        this.renderer.render(this.HouseScene, this.HouseCamera);
      }
    };

    // starting the animation loop
    animateLooping();
  }
}




// (Issue) - i had issue before in setting up the webpage
// In order to make sure, it work i have to use DOMContentLoaded

// Once the webpage is fully loaded 
window.addEventListener('DOMContentLoaded', () => {

  // Start the actual scene 
  new ThreejsSceneManager();
});