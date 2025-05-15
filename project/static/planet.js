// //Here, we will be importing three
import * as THREE from 'three';
// Reference - Threelibrary, for interactive, zoom in and out in the camera 
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// This is will be main menu scene

// This is the class for the planetMainMenuScene
export class planetMainMenuScene {
    constructor(renderer) {

        this.renderer = renderer; // rendering 
        this.scene = new THREE.Scene(); // setting up the planet scene
        this.scene.background = new THREE.Color(0x000000); // Setting up the background colour

        this._initMainMenuCamera(); //  setup function for camera 
        this._initMainMenuControls();//  setup function for controls 
        this._createMainMenuLights();//  setup function for lights 
        this._createMainMenuPlanet(); //  setup function for Planet 
        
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
        this.camera.position.set(3000, 1500, 3000);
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


// Function to create the Earth
_createMainMenuPlanet() {
  // Here we will be loading the texture
  const loader = new THREE.TextureLoader();
  loader.load('/static/textures/8k_earth_daymap.jpg', (texture) => {
    // Creating geometry circle shape at 1000, 64, 64
    const geometry = new THREE.SphereGeometry(1000, 64, 64);
    // Mapping the material 
    const material = new THREE.MeshStandardMaterial({ map: texture });

    // Applying the material and shape
    const planet = new THREE.Mesh(geometry, material);
    // adding the Earth to the scene 
    this.scene.add(planet); 
  });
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