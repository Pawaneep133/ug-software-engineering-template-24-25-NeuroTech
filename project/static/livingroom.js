// livingroom.js
// Here, we will be importing the three.js
import * as THREE from 'three';
// Here, we will be importing cannon-es 
// CANNON will be used in building the scene in first person, collision, gravity etc.
import * as CANNON from 'https://cdn.skypack.dev/cannon-es';

// Here we will be exporting the class that builds and run the living room.
export class LivingRoomHouse {
  constructor(container) {
    // Storing into HML Container element
    this.container = container; // We have created into index.htnml 
    // Creating a new three.js scene for the experience for player
    this.scene = new THREE.Scene();
    // Setting up the background colour for the scene, it will be dark background 
    this.scene.background = new THREE.Color(0x181818);
 

    // Setting up the camera for the player, on 75 fov, and depending width and height 
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    // setting up the position of the camera
    this.camera.position.set(0, 1.6, 5);

    // // Create a WebGL renderer 
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    // Match with the size
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    container.innerHTML = '';
    /// Adding to the container 
    container.appendChild(this.renderer.domElement);

    // Here, we will be creating a clock to track through the frame 
    this.clock = new THREE.Clock();
    // Here, we will be creating the objects to track key presses from the player 
    this.keys = {};


    // Here, we will be using the Cannon-es for new phyics world 
    this.world = new CANNON.World();
    // Reference - Google, I have got gravity value and how to set world from google 
    // setting the gravity just like earth 
    this.world.gravity.set(0, -9.82, 0);

    // Adding lights to the scene 
    this._createRoomLights();
    // Adding room to the scene 
    this._createRoomLivingroom();
    // Starting the rendering loop 
    this._RenderLoop();
  }



// Here, i will be creating method for the livingroon to set out the light inside the room
  _createRoomLights() {
    // Setting out the hemiLightLivingroom in the scene 
    const hemiLightLivingroom = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
    // adding the light to the scene 
    this.scene.add(hemiLightLivingroom);

// Creating the directional light and colour 
    const directionalLightLivingroom = new THREE.DirectionalLight(0xffffff, 0.8);
// Setting out the position of the light 
    directionalLightLivingroom.position.set(10, 10, 10);
// Adding the ligh to the scene 
    this.scene.add(directionalLightLivingroom);
  }

// Here, i will be creating a method for room
  _createRoomLivingroom() {
    // setting out the width of the room
    const width = 25;
    // setting out the height of the room
    const height = 4;
    // setting out the depth of the house
    const depth = 20;
    
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(width, depth),
      new THREE.MeshStandardMaterial({ color: 0x888888 })
    );


   
    // Rotate the floor to lay down
    floor.rotation.x = -Math.PI / 2;
    // shows shadow on the floor
    floor.receiveShadow = true;
    // adding to the floor to scene 
    this.scene.add(floor);

    // Physics Floor
    // Reference - Google
    const groundShapeLivingRoom = new CANNON.Plane(); // setting the shape  of the floor in physics wall
    const groundBody = new CANNON.Body({ mass: 0 });
    groundBody.addShape(groundShapeLivingRoom); // Shape 
    groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0); // Rotate to match the floor lay. 
    // adding to physics floor of the house 
    this.world.addBody(groundBody);


   // setting out the wall material 
    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x555555 });

    // Wall + Physics helper
    // Here, we create the variable create the wall
    const addingWall = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { // Reference - Google 
    // Combinng the wall material to the shape 
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMaterial);
      // setting up the mesh position 
      mesh.position.set(x, y, z);
      // adding to the scene 
      this.scene.add(mesh);

      // Here we will be making a shape which will be moving the player 
      const shape = new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2));
      const body = new CANNON.Body({ mass: 0 });
      // adding shape to body 
      body.addShape(shape);
      // setting out the posit
      body.position.set(x, y, z);
      body.quaternion.setFromEuler(rx, ry, rz);
      this.world.addBody(body);
    };

// Here, we will be creating the actual walls of the livingroom
// setting up  the back walll
    addingWall(width, height, 0.2, 0, height / 2, -depth / 2);
// setting up the front wall
    addingWall(width, height, 0.2, 0, height / 2, depth / 2);
// setting up the left wall for the room
    addingWall(0.2, height, depth, -width / 2, height / 2, 0);
// Setting up right wall for the room
    addingWall(0.2, height, depth, width / 2, height / 2, 0);
// setting up the ceiling for the room 
    addingWall(width, 0.2, depth, 0, height, 0);
  }

  // Creating the render loop
  // Reference Stack Overflow 
  _RenderLoop = () => {
    requestAnimationFrame(this._RenderLoop);
    const delta = this.clock.getDelta();

  
    this.renderer.render(this.scene, this.camera);  // Rendering the scene from the camera view
  }

}
