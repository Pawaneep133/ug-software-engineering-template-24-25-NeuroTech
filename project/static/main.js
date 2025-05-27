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
// importing LivingRoomHouse from bedroom.js
import { LivingRoomHouse } from '/static/livingroom.js';
// importing BathroomHouse from bathroom.js
import { BathroomHouse } from '/static/bathroom.js';
// importing BathroomHouse from bedroom.js
import { BedroomHouse } from '/static/bedroom.js';
// importing the audio  from the audioRoom.js
import { audio } from './audioRoom.js';
// importing the porch file  from the PorchRoom.js
import { PorchRoom } from '/static/porch.js';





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
      console.error('Error creating houses' );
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
       audio.playplanetPageSound(); // playing the sound 
     
      
    });


  // Here, we will be setting for the Starting page  to the planet(Introduction page)page
  
    document.getElementById('start-button')?.addEventListener('click', () => {
    // Here, we will be hidig the start-container, using none 
   document.getElementById('start-container').style.display = 'none'; 
   // going to the planet-controls
   document.getElementById('planet-controls').style.display = 'block'; 
});



   // Back to 2 second page
    document.getElementById('zoom-to-planet-button')?.addEventListener('click', () => { // when click on button
      this.currentSceneNeuroTech = 'planet';// setting the current scene to planet
      this._Smooting_zoom_House(this.planetMainMenuScene.getCamera(), new THREE.Vector3(0, 700, 1800), new THREE.Vector3(0, 0, 0));
      document.getElementById('city-controls').style.display = 'none';
      // Displaying  city-controls and hiding the planet-controls
      document.getElementById('planet-controls').style.display = 'block';
      audio.stopplanetPageSound();    // playing the sound 
     
     
      
    });
 

    // Reseting all of the events in the scene 
    document.getElementById('reset-button')?.addEventListener('click', () => {
      resetEffectsCity(this.HouseScene); 
    });
  const livingroomBtn = document.getElementById('enter-livingroom-button'); // Get the button element

  if (livingroomBtn) {
  livingroomBtn.addEventListener('click', () => { // Set up click event listener
    const canvas = document.getElementById('three-canvas'); // Get main 3D canvas
    const container = document.getElementById('livingroom-container'); // Get container for living room experience

    if (canvas) canvas.style.display = 'none'; // Hide the main canvas
    if (container) {
      container.style.display = 'block'; // Show the living room container
      new LivingRoomHouse(container); // Start the living room experience
    } else {
      console.error('Error'); // Log error if container not found
    }
  });
}
// Get the button element
 const bathroomBtn = document.getElementById('enter-bathroom-button');
    if (bathroomBtn) {
      // Set up click event listener
      bathroomBtn.addEventListener('click', () => {
        const canvas = document.getElementById('three-canvas');
        // Get container for Bathroom experience
        const container = document.getElementById('bathroom-container');
        // Hide the main canvas
        if (canvas) canvas.style.display = 'none';
        if (container) {
          container.style.display = 'block';2
          // Show the Bathroom container
          new BathroomHouse(container);
        } else {
          console.error('Missing');
        }
      });
    }
    
// Get the button element
  const bedroomButton = document.getElementById('enter-bedroom-button');
if (bedroomButton) {
   // Set up click event listener
  bedroomButton.addEventListener('click', () => {
    const canvas = document.getElementById('three-canvas');
     // Get container for Bedroom
    const container = document.getElementById('bedroom-container');
        // Hide the main canvas
    if (canvas) canvas.style.display = 'none';
    if (container) {
      container.style.display = 'block';
         // Show the Bedroom container
      new BedroomHouse(container);
    } else {
      console.error('error');
    }
  });
}

// Get the button element
const porchButton = document.getElementById('enter-porch-button');
if (porchButton) {
  // Set up click event listener
  porchButton.addEventListener('click', () => {
    const canvas = document.getElementById('three-canvas');
    const container = document.getElementById('porch-container');
    
    if (canvas) canvas.style.display = 'none';
    if (container) {
      container.style.display = 'block';
      // Show the Bedroom container
      new PorchRoom(container); 
    } else {
      console.error('error');
    }
  });
}





  


  


  }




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

       // change the cameraâ€™s look direction based on the target 
      camera.lookAt(startLooking.lerp(targetLookAt, t));
      // Here, we just using the if statment in saying if animation isnâ€™t finished yet, run this function again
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

        // Draw the planet scene using its camera â€” this makes the 3D image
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