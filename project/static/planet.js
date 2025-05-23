
// /Here, we will be importing three
import * as THREE from 'three';
// Reference - Threelibrary, for interactive, zoom in and out in the camera 
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
// importing the audio  from the audioRoom.js
import { AudioManagerRoom } from './audioMenu.js';


// This is will be main menu scene


// This is the class for the planetMainMenuScene

export class planetMainMenuScene {
    constructor(renderer) {
    const audio = new AudioManagerRoom();
   

        this.renderer = renderer; // rendering 
        this.scene = new THREE.Scene(); // setting up the planet scene
        this.scene.background = new THREE.Color(0x001f3f // Setting up the background colour



); 
        

        this._initMainMenuCamera(); //  setup function for camera 
        this._initMainMenuControls();//  setup function for controls 
        this._createMainMenuLights();//  setup function for lights 
        this._CreatePlatformWithRing();  // setup platform and led around
        this._loadCharacterModel();   // setting up character model to the scene 
       
        
        
    }

    // Helper function for the camera

    _initMainMenuCamera() {
         // Here, i will be setting up the PerspectiveCamera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            1,
            20000
        );
        // Making up the positions
        this.camera.position.set(0, 700, 1800);
        this.camera.lookAt(0, 0, 0);
    }
// Private function for the controls 
    _initMainMenuControls() {
        // Orbit Controls to see 360
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    }


// This is the actual function which will be creating the  light in the scene
    _createMainMenuLights() {
    // Here, we will be setting up the directionalLight at  white light with 3 intensity 
        const directionalLight = new THREE.DirectionalLight(0xffffff, 3);

        // setting the position of the light 
        directionalLight.position.set(5000, 5000, 5000);
        // Adding into the scene 
        this.scene.add(directionalLight);

        // Here, we will be setting up ambientLight at 0x404040 and 2 intensity

        const ambientLight = new THREE.AmbientLight(0x404040, 2);
        // adding into the scene 
        this.scene.add(ambientLight);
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




// Here, we will be setting the ground of the house(platform)
    
    _CreatePlatformWithRing() {
         // Setting the radius of the circle which is 900
        const radius = 900;
      // Setting up the ground mesh 
  // Reference - Google 
        const ground = new THREE.Mesh(
            new THREE.CircleGeometry(radius, 10),// setting the 64 segmnents using teh CircleGeometry
            new THREE.MeshStandardMaterial({
                color: 0x001f3f // blue
,
                roughness: 0.6,
                metalness: 0.4
            })
        );


        ground.rotation.x = -Math.PI / 2;
        // adding into the scene 
        this.scene.add(ground);


        // Here, we will be creating led ring around the character, intial plan was ring around platform, but it has been changed.
        const ledRing = new THREE.Mesh(
            // setting the RingGeometry of the ring led
              new THREE.RingGeometry(radius - 5, radius + 10, 900, 10, 0, Math.PI), // Half circle (180°)
            new THREE.MeshBasicMaterial({
                // setting out the colour
                color: 0xffea00

,      
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 9
            })
        );
        ledRing.rotation.x = -Math.PI / 56;
        // adding the led ring into the scene
        this.scene.add(ledRing);

        
    }

    // This is the actual function which will help us loading the character into the 3d 
    _loadCharacterModel() {
       
        // Here, we will be using the GLTFLoader to load the character
        const loader = new GLTFLoader();
        loader.load( 
            '/static/models/simple_character/scene.gltf', // The path of the character
            // callback function that runs once the model is successfully loaded.
            (gltf) => {
                // once it is loaded, it will be stored into this variable 
                const character = gltf.scene;

                character.scale.set(180, 180, 180);     // Adjusting scale, depending on the size
                character.position.set(0, 10, 0);     //  setting the position, in the middle of the webpage

                

                this.scene.add(character); // Adding the chaa
                
            },
           
            
        );
    }

    // getting scene 
    getScene() {
        return this.scene;
    }
// getting the camera
    getCamera() {
        return this.camera;
    }
// getting the controls 
    getControls() {
        return this.controls;
    }
}


