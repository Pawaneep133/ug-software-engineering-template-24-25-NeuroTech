//Porch.js
// This is the script for Porch.js, which manages the Bathroom of the house, such as room, light, camera, player etc 
// Here, we will be importing the three.js
import * as THREE from 'three';
// Here, we will be importing cannon-es 
// CANNON will be used in building the scene in first person, collision, gravity etc.
import * as CANNON from 'https://cdn.skypack.dev/cannon-es';
import { audio } from './audio.menu.js';





// Here we will be exporting the class that builds and run the Porch .
export class PorchRoom {
  constructor(container) {
    // Storing into HML Container element
    this.container = container; // We have created into index.htnml 
    // Creating a new three.js scene for the experience for player
    this.scene = new THREE.Scene();
    // Setting up the background colour for the scene, it will be dark background 
    this.scene.background = new THREE.Color(0x181818);
    audio.playquizClick(); 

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
    this._createPorchHouse();
   // Create the player in the room by adding physics object
    this._createRoomPlayer();
  // Keyboard cosntrols for the player, for the input. 
    this._addKeyboardListenersInput();
    // Adding the setup switching, where players will be able to switch between scenes
    this._RoomSwitching();
    // Adding BackToMainMenu to make sure player able to travel back to main menu page 
    this._setupSwitchToMainMenu();
    // Adding porch lamp to the screen, Three.js
      this.__creatingPorchLamp(); 
    // This function is used for syncing the data from the sensors to turn the light on, when pir detect someone
     this._syncPorchLampSensorHouse();
     // Adding the function for the smart locl challenge1
    this._SmartLockChallenge1();
  
     this._addingDoorRoom(); 
    // Starting the rendering loop 
    this._RenderLoop();

    
  }



// Here, i will be creating method for the livingroon to set out the light inside the room
  _createRoomLights() {
    // Setting out the hemiLightLivingroom in the scene 
    const hemiLightLivingroom = new THREE.HemisphereLight(0xffeeb1, 0x080820, 1.2);
    // adding the light to the scene 
    this.scene.add(hemiLightLivingroom);

// Creating the directional light and colour 
    const directionalPorchroom = new THREE.DirectionalLight(0xffffff, 1);
// Setting out the position of the light 
    directionalPorchroom.position.set(10, 10, 10);
// Adding the ligh to the scene 
    this.scene.add(directionalPorchroom);
  }

// Here, i will be creating a method for room for the side of the porch
  _createPorchHouse() {
    // setting out the width of the room
    const width = 5;
    // setting out the height of the room
    const height = 5;
    // setting out the depth of the house
    const depth = 10.5;
   

   // Here, we just sitting the titles to the rooom
  const floorTexture = new THREE.TextureLoader().load('/static/textures/PavingStones141_1K-JPG_Color.jpg');
  floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
  //  setting  4 by 4 
  floorTexture.repeat.set(4, 4); 

  // Herem we just creating a variable that stores the width and depth of the floor 
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    /// adding the floor texture to the titles 
    new THREE.MeshStandardMaterial({ map: floorTexture })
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
    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xD8CBAF });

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
    addingWall(width, height, 0.1, 0, height / 2, -depth / 2);
// setting up the front wall
    addingWall(width, height, 0.2, 0, height / 2, depth / 2);
// setting up the left wall for the room
    addingWall(0.2, height, depth, -width / 2, height / 2, 0);
// Setting up right wall for the room
    addingWall(0.2, height, depth, width / 2, height / 2, 0);
// setting up the ceiling for the room 
    addingWall(width, 0.2, depth, 0, height, 0);
  }
  
// Here, wew will be porch lamp which will be showing the colour yellow whenever the user come and do something
// Porch lamp setup
__creatingPorchLamp() {
  // creating the SphereGeometry
  this.bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 16, 16),
    // creating the material 
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x000000,
      emissiveIntensity: 1.2
    })
  );
  // Setting up the position of the bulb
  this.bulb.position.set(-2, 0.9, -4);

  // Setting the bulb light
  this.bulbLight = new THREE.PointLight(0xffff00, 0, 6); 
  // Setting up the bulblight position
  this.bulbLight.position.copy(this.bulb.position);


  // Here, we will be creating the pole for the mesh
  const pole = new THREE.Mesh(
    // Setting up the actual position 
    new THREE.CylinderGeometry(0.04, 0.04, 0.8, 12),
    // setting up the mesh material
    new THREE.MeshStandardMaterial({ color: 0x333333 })
  );
  // setting up position for the pole
  pole.position.set(-2, 0.5, -4);

  // Here, we will be group all of the items
  const group = new THREE.Group();
  group.add(this.bulb, this.bulbLight, pole);
  // adding all of the items into one group
  this.scene.add(group);
}


// Here, we will be setting up a function, help us in getting the data and set to the lamp
// Wheneeve someone stand front of pir sensor, the light will be on(usually yellow colour)
// I have used varies tools, such as google and external tools in setting up this function. 
_syncPorchLampSensorHouse() {
  // creating a variable, which will be listening the mqttt messages
  const socket = io();
  // a variable to stored timout, help us turning the light off 
  let timeout = null;
// Here, i have used google and stack overflow
// Reference - stack overflow 


// Here the message will be listen up
  socket.on('mqtt_message', (data) => {
    try {
      // converting these messages into the objects, so javascript can understand 
      const parsed = JSON.parse(data.message);

      // Here, i have used external tools to set up, as this was first sensor which need to be connected 
      // This if statment checks if message is from living room or the front room or whether it is the actual pir sensor
      if ((parsed.room === 'front' || parsed.room === 'living') && parsed.component === 'pir') {
        // if it is turn into the 1 
        const motion = parsed.value === 1;

        // if the motion is detected, it will be appear yellow
        this.bulb.material.emissive.setHex(motion ? 0xffff00 : 0x000000); 
        this.bulbLight.intensity = motion ? 0.9 : 0;

        // This was used mainly if the previous things is running 
        // if previous timer is running then clear, if not 
        if (timeout) clearTimeout(timeout);
        // set the timer 
        if (motion) {
          timeout = setTimeout(() => {
            // setting out the material 
            this.bulb.material.emissive.setHex(0x000000);
            // setting out the intensity
            this.bulbLight.intensity = 0;
            // and number of seconds which need to be on
          }, 5000);
        }
      }
      // if there is any problem, a error message will be shown
    } catch (err) {
      console.error('Error', err);
    }
  });
}



// Here, i will be creating the porch of the house
_addingDoorRoom() {
    // setting up the texture for the door
  const textureLoader = new THREE.TextureLoader();
  const doorTexture = textureLoader.load('/static/textures/Door002_1K-JPG_Color.jpg'); // replace with your texture path

  // setting out door mesh
  this.door = new THREE.Mesh(
    // setting up the door BoxGeometry
    new THREE.BoxGeometry(0, 4, 2), 
    // setting up the material 
    new THREE.MeshStandardMaterial({
      map: doorTexture, // Apply the texture here
      
    })
  );

  // Rotating the door 
  this.door.rotation.y = Math.PI / 2;
  //setting up position of the door
  this.door.position.set(0, 1, -5);

  
  // setting up group 
  const group = new THREE.Group();
  // add door 
  group.add(this.door);
   // add door to scene
  this.scene.add(group);
}




////////////////////////////////////////////////////////
// Here we will be creating the player as an physical object
  _createRoomPlayer() {
  // Creating the shape for the player, with the radius 0.5
  const shape = new CANNON.Sphere(0.5);
  // Creating the body which consist of mass, shape and the position 
  // Reference - Google, Youtube videos
  // I have to use varies tools, including youtube in uderstanding how body works.
  this.playerBody = new CANNON.Body({
    mass: 5, // Mass, so it moves like earth ds
    shape,
    position: new CANNON.Vec3(0, 1, 4), // setting up the position 
    
  });
  // adding the body to the world 
  this.world.addBody(this.playerBody);
}


// Reference - Google 
// I have obtained this code from google website, stack overflow
_addKeyboardListenersInput() {
  window.addEventListener('keydown', e => this.keys[e.code] = true); // selecting the mark down the key
  window.addEventListener('keyup', e => this.keys[e.code] = false);  // selecting the mark up the key
}








// Here, we will be setting off the movement of the player.
_PlayerhandleMovement() {
  // setting out the speed
  const speed = 5;
  // setting out the  velocity 
  const vel = this.playerBody.velocity;

  vel.x = 0;
  vel.z = 0;

  


  
// Moving forward "W"
  if (this.keys['KeyW']) vel.z -= speed;
// Moving backward "S"
  if (this.keys['KeyS']) vel.z += speed;
// Moving left "A" 
  if (this.keys['KeyA']) vel.x -= speed;
// Moving right "D"
  if (this.keys['KeyD']) vel.x += speed;
}
// Here we will be defining the room switching method, to help room switch. 
_RoomSwitching() {
  // Refeence that the main canvas will be  render.
  const canvas = document.getElementById('three-canvas');
  // Here we will be making an helper function, which take the room if and class that calls the class which i will be setting up through out the files
  const switchRoom = (roomId, RoomExperience) => {
    // Here, we have set none, it will hide the page that user currently are.
    this.container.style.display = 'none';

    /// Reference - Using Google, other tools to understand  below  concept on how different conatiners works
    // And i have obtained this code from stack overflow, other website 

    // The  list will be loop through, it will be hide the room that an user is currently at 
    ['bathroom-container', 'livingroom-container', 'bedroom-container'].forEach(id => {
      if (id !== roomId) document.getElementById(id)?.style?.setProperty('display', 'none');
    });

    
    // I have created variable which stores the room if 
    const newContainer = document.getElementById(roomId);
    // If newContainer
    if (newContainer) {
      // Hide the main canvas 
      canvas.style.display = 'none';
      // Block it
      newContainer.style.display = 'block';
    // Create an instance of the new room,
      new RoomExperience(newContainer);
    } else {
      console.error(`Error`);
    }
  };
 
  //  Here we will be defining the variable, and getting the element which we have set in the html file 
  const bathroomButton = document.getElementById('enter-bathroom-button');
  // if bathroomBtu
  if (bathroomButton) {
    // call the switchRoom function and go to bathroom.js file
    bathroomButton.onclick = () => import('/static/bathroom.js')
      .then(mod => switchRoom('bathroom-container', mod.BathroomHouse)); // setting out class beforhand 
  }
 //  Here we will be defining the variable, and getting the element which we have set in the html file 
  const BedroomButton = document.getElementById('enter-bedroom-button');
    // if BedroomButton
  if (BedroomButton) {
     // call the switchRoom function and go to bathroom.js file
    BedroomButton.onclick = () => import('/static/bedroom.js')
      .then(mod => switchRoom('bedroom-container', mod.BedroomHouse)); // setting out class beforhand 
  }
}

// Here, we will be setting out a function for user to perform a challenge 
// Name of the funtion
_SmartLockChallenge1() {
  // setting out to get the referemce from the html 
  const lockButton = document.getElementById('start-lock-button');
  const bathroomButton = document.getElementById('start-porch-button');

  // Here, we will be adding if statment 
  // if lock button and bathroom button exits 
  if (lockButton && bathroomButton) {
    // it will be hiding the bathroom button 
    bathroomButton.style.display = 'none'; 

  //  Here, we will be getting the event when click on the unlock button
    lockButton.addEventListener('click', () => {
      // setting out the code 
      const code_energy= prompt("Enter the correct answer:");
      
      if (code_energy === "5") {
        // bathroom button will be show 
        bathroomButton.style.display = 'inline-block'; 
        //lockbutton will be hide  
        lockButton.style.display = 'none'; 
      } 
      
    });
  }
}


// Here, we will be creating an method inside the class, so when the user is in room, they can go back to the main menu page
_setupSwitchToMainMenu() {
  // Here, i have set up an variable, which gets the button from the html
  const planetBtn = document.getElementById('zoom-to-planet-button');
  // if planetBtn preses
  if (planetBtn) {
    planetBtn.onclick = () => {
      //This is a loop that goes through all room container IDs. and hides all all containers
      ['bathroom-container', 'livingroom-container', 'bedroom-container'].forEach(id => {
        document.getElementById(id)?.style?.setProperty('display', 'none');
      });
      //	Retrieves the main menu page used by Three.js to render.
      const canvas = document.getElementById('three-canvas');
      if (canvas) canvas.style.display = 'block';
      document.getElementById('planet-controls')?.style?.setProperty('display', 'block');
      document.getElementById('city-controls')?.style?.setProperty('display', 'none');
    };
  }
}
  // Creating the render loop
  // Reference Stack Overflow 
  _RenderLoop = () => {
    requestAnimationFrame(this._RenderLoop);
    const delta = this.clock.getDelta();
  
    // Handing the movement of the player every frame 
    this._PlayerhandleMovement(); // Handle movement on every frame
    // Step physics simulation
    this.world.step(1 / 60, delta); 

   const pos = this.playerBody.position; // Here, we will be getting the player position
   this.camera.position.set(pos.x, pos.y + 0.5, pos.z); // Here, we will be setting the player with the camera, where camera will be followed with camera
   this.camera.lookAt(pos.x, pos.y + 0.5, pos.z - 1); // Look forward

  
    this.renderer.render(this.scene, this.camera);  // Rendering the scene from the camera view
  }

}
