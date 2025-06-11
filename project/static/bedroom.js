//Bedroom.js
// This is the script for Bedroom.js, which manages the Bathroom of the house, such as room, light, camera, player etc 
// Here, we will be importing the three.js
import * as THREE from 'three';
// Here, we will be importing cannon-es 
// CANNON will be used in building the scene in first person, collision, gravity etc.
import * as CANNON from 'https://cdn.skypack.dev/cannon-es';


      

// Here we will be exporting the class that builds and run the Bedroom .
export class BedroomHouse {
  constructor(container) {
    // Storing into HML Container element
    this.container = container; // We have created into index.htnml 
    // Creating a new three.js scene for the experience for player
    this.scene = new THREE.Scene();
    // Setting up the background colour for the scene, it will be dark background 
    this.scene.background = new THREE.Color(0x1a1a1a);
 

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
   // Create the player in the room by adding physics object
    this._createRoomPlayer();
  // Keyboard cosntrols for the player, for the input. 
    this._addKeyboardListenersInput();
    // Adding the setup switching, where players will be able to switch between scenes
    this._RoomSwitching();
    // Adding BackToMainMenu to make sure player able to travel back to main menu page 
    this._setupSwitchToMainMenu();
 // Here we writing down the method which helps in creating the ceiling light
     this._addCeilingRingLightRoom();
  // Here we writing down the method which helps making the matress at the room
  this._addMattressRoom(); 
  // Here we writing down the method which helps in creating the TV screen
  this._addingTVScreenRoom();
  // Syncing method to get the bedroom button working
  this._syncTVWithBedroomButton();

   

    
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
      new THREE.MeshStandardMaterial({ color: 0xb0c4de })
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
    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x999999 });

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

// Here, we will be creating a ring light inside the beed room 
 _addCeilingRingLightRoom() {
  // radius of the ring light
  const radius = 6;
  // Here we will be setting the shape of the ring 
  const ring_light = new THREE.Mesh(
    new THREE.RingGeometry(radius - 0.1, radius + 0.1, 128),
    // Setting the material of the light 
    new THREE.MeshBasicMaterial({
      // sigghtly blue
      color: 0x00ffff,
      side: THREE.DoubleSide,
    
      transparent: true,
      opacity: 0.7
    })
  );
  ring_light.rotation.x = -Math.PI / 2;
  ring_light.position.set(0, 3.7, 0); // near ceiling
// adding the ring to the scene 
  this.scene.add(ring_light);
  this.ceilingRing = ring_light;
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

// Here, we will be making the mattress
  _addMattressRoom() {
    // setting out the mattress
  const mattress_Room = new THREE.Mesh(
    // Making the shape of the mattress
    new THREE.BoxGeometry(4, 1, 2),
    /// Setting the material of the mattress
    new THREE.MeshStandardMaterial({ color: 0x8B4513 })
  );
  // Setting the position of the mattress
  mattress_Room.position.set(-6, 0.15, 2); // slightly above floor level
  // addingf t
  this.scene.add(mattress_Room);
}

// Here we will be adding tv screen to the wall
 _addingTVScreenRoom() {
  // Setting out the tgv geometry 
  const tvGeometry = new THREE.BoxGeometry(6, 3.5, 0.1);
  // Setting the materiak of the tv 
  const tvMaterial = new THREE.MeshStandardMaterial({
    color: 0x111111,
    emissive: 0x000000,
    roughness: 0.5,
    metalness: 0.8
  });

  // Combining the shape and the material
  const tvScreenRoom = new THREE.Mesh(tvGeometry, tvMaterial)
  tvScreenRoom.position.set(0, 2, -8.9); 

  // adding the tv screeen to scene
  this.scene.add(tvScreenRoom);
  this.tvScreenRoom = tvScreenRoom;
}

// Here, we will be collecting the data from the sensor 
// Turning tv on screen when button is pressed down 
// Reference - Google, i have used external tools as well in setting up this sync function
_syncTVWithBedroomButton() {
  // Here we will be setting up socket, which will be conntecting to mqtt and getting the data 
  const socket = io(); 
  // Setting out  the timehouse
  let timeout = null;
 // Here the message will be listen up
  socket.on('mqtt_message', (data) => {
    try {
       // converting these messages into the objects, so javascript can understand 
      const parsed = JSON.parse(data.message);

      // Here, we will be setting up the if statment, matching up the assigment message.
      // Once this matches is done 
      if (
        parsed.house === 'middle' &&
        parsed.room === 'bedroom' &&
        parsed.component === 'button' &&
        parsed.value === -1
      ) {
        if (!this.tvScreenRoom) return;

        // A screen will be turning on with the blulish colour 
        this.tvScreenRoom.material.emissive.setHex(0x2222ff);

        // Here with the timout, after 8 second, it will be going to normal state
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => {
          this.tvScreenRoom.material.emissive.setHex(0x000000);
        }, 8000);
      }
    } catch (err) {
       // if there is any problem, a error message will be shown
      console.warn('error:', err);
    }
  });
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
