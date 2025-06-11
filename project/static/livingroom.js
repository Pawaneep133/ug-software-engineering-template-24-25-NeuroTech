// livingroom.js
// This is the script for livingroom.js, which manages the livingroom of the house, such as room, light, camera, player etc 
// Here, we will be importing the three.js
import * as THREE from 'three';
// Here, we will be importing cannon-es 
// CANNON will be used in building the scene in first person, collision, gravity etc.
import * as CANNON from 'https://cdn.skypack.dev/cannon-es';
// importing the audio  from the audioRoom.js
import { audio } from './audio.menu.js';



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
   // Create the player in the room by adding physics object
    this._createRoomPlayer();
  // Keyboard cosntrols for the player, for the input. 
    this._addKeyboardListenersInput();
    // Adding the setup switching, where players will be able to switch between scenes
    this._RoomSwitching();
    // Adding BackToMainMenu to make sure player able to travel back to main menu page 
    this._setupSwitchToMainMenu();
    // adding tv screen room Method
   this._addingTVScreenRoom();
   
   this._syncDiscoLightSensor();
   this._syncTVWithMotion()

   // Adding a method Disco Light
   this._createLivingroomDiscoLight();
   // Adding speaker to scene 
   this._createLivingroomSpeaker();

   this._syncSpeakerWithMotionLivingRoom();
   this._syncingTVSensorLivingroom();



    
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



// Here, we will be creating speaker in the living room
// Setting up the function
_createLivingroomSpeaker() {
  // setting up the speaker
  const speaker = new THREE.Mesh(
    // creating the shape
    new THREE.BoxGeometry(0.5, 1, 0.5),
    // setting up the material on speaker
    new THREE.MeshStandardMaterial({ color: 0x333333, emissive: 0x000000 })
  );
  // setting up the speaker position
  speaker.position.set(2, 1, -7); 
  // adding the speaker to the scene
  this.scene.add(speaker);
  this.livingSpeaker = speaker;
}

// Here, we will be setting up a function, help us in getting the data and set the speaker in colourfull mode
// I have used various tools, such as google and external tools in setting up this function. 
// settig out the function
_syncSpeakerWithMotionLivingRoom() {
    // creating a variable, which will be listening the mqttt messages
  const socket = io();
    // a variable to store timout
  let timeout = null;
// Here the message will be listen 
  socket.on('mqtt_message', (data) => {
    try {
       // converting these messages into the objects, so javascript can understand
      const parsed = JSON.parse(data.message);

      // if living room pir is on 1
      if (parsed.room === 'living' && parsed.component === 'pir' && parsed.value === 1) {
        // a glowing purple colour will be shown
        this.livingSpeaker.material.emissive.setHex(0xff00ff); 
        audio.playdiscoClick(); 
        // setting out timeout, so light will be on for some time 
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => {
          this.livingSpeaker.material.emissive.setHex(0x000000);
        }, 5000);

      } else if (parsed.value === 0) {
  
    if (timeout) clearTimeout(timeout); 
    this.livingSpeaker.material.emissive.setHex(0x000000); 
    audio.stopdiscoSound(); 
  }
    } catch (err) {  // setting error if problem 
      console.error('Speaker:', err);
    }
  });
}




// Reference - Google 
// I have obtained this code from google website, stack overflow
_addKeyboardListenersInput() {
  window.addEventListener('keydown', e => this.keys[e.code] = true); // selecting the mark down the key
  window.addEventListener('keyup', e => this.keys[e.code] = false);  // selecting the mark up the key
}

// Here, we will be creating the livingroom led(disco light)
_createLivingroomDiscoLight() {
  // creating the SphereGeometry, setting up all colour of the disco light
  this.livingLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      
    })
  );

  // Set position near the ceiling
  this.livingLed.position.set(0, 3.8, 0);

  // Light from the bulb (initially off)
  this.livingLedLight = new THREE.PointLight(0xffffff, 0, 8);
  this.livingLedLight.position.copy(this.livingLed.position);

  // Group them together
  const group = new THREE.Group();
  group.add(this.livingLed, this.livingLedLight);

  // Add to scene
  this.scene.add(group);
}



// Here, we will be creating tv, which will be displaying the text of tempature and humanity

// Making a function 
_addingTVScreenRoom() {
  // Setting out the shape of the tv
  const tvGeometry = new THREE.BoxGeometry(6, 3.5, 0.1); 

  // Here we will be creating canvas into tv which will be showing the data 
  const canvas = document.createElement('canvas');
  // Setting up the width
  canvas.width = 512;
  // setting up the height
  canvas.height = 256;
  const context = canvas.getContext('2d');

  // Here we will be setting up intial colour
  context.fillStyle = '#000000';
  // filling into the canvas
  context.fillRect(0, 0, canvas.width, canvas.height);
 // setting up fillstyle
  context.fillStyle = '#ffffff';
  // setting up the font
  context.font = '28px Arial';
  // filing a text, where we will be getting data 
  context.fillText('Waiting for data.', 50, 130);
  
  // setting up the texture
  const texture = new THREE.CanvasTexture(canvas);

  const tvMaterial = new THREE.MeshStandardMaterial({
    map: texture,
    emissive: 0x000000,
    roughness: 0.5,
    metalness: 0.8
  });

  // Here we will be creating the tv screen
  const tvScreen = new THREE.Mesh(tvGeometry, tvMaterial);
  // setting up the position
  tvScreen.position.set(0, 2, -8.9);
 // adding into scene
  this.scene.add(tvScreen);

  // Store for later updates
  this.tvScreenRoom = tvScreen;
  this.tvCanvas = canvas;
  this.tvContext_Livinngroom = context;
  this.tvTexture = texture;
}

// setting out the function
_syncingTVSensorLivingroom() {
   // creating a variable, which will be listening the mqttt messages
  const socket = io();

  socket.on('mqtt_message', (data) => {
    try {
         // converting these messages into the objects, so javascript can understand 
      const parsed = JSON.parse(data.message);

      // Show temp and humidity from sensing room
      if (parsed.room === 'sensing' && ['temp', 'humidity'].includes(parsed.component)) {
        const label = parsed.component.toUpperCase();
        const value = parsed.value;
  /// Reference - Google
        this.tvContext_Livinngroom.fillStyle = '#000000'; // setting up fill style 
        this.tvContext_Livinngroom.fillRect(0, 0, this.tvCanvas.width, this.tvCanvas.height);
        this.tvContext_Livinngroom.fillStyle = '#00ffcc';
        this.tvContext_Livinngroom.font = '30px Arial';  // setting out the arial 
        this.tvContext_Livinngroom.fillText(`${label}: ${value}`, 60, 130);
        // Tv texture update true 
        this.tvTexture.needsUpdate = true;
      }
    } catch (err) { // If there is problem, a error will be shown 
      console.error(' error:', err);
    }
  });
}
_syncDiscoLightSensor() {
  //Connecting to the MQTT server using Socket.IO.
  const socket = io();
  // setting up disco interval
  let disco_Interval = null;
   // setting out the timout
  let timeout = null;
 // listening the mqtt message 
  socket.on('mqtt_message', (data) => {
    try {   // Convert into javascript  objects 
      const parsed = JSON.parse(data.message);


      // Here, we will be setting up the condition for the room 
      // if room == living and pir == 1
      if (parsed.room === 'living' && parsed.component === 'pir' && parsed.value === 1) {
        // Starting disco light effect
        clearInterval(disco_Interval);
        clearTimeout(timeout);
       

        // This was used, in stoping beforehand light and creating light flashing
        disco_Interval = setInterval(() => {
          //  using random function to display the colour
          const color = Math.floor(Math.random() * 0xffffff);
          this.livingLed.material.emissive.setHex(color);
          this.livingLedLight.color.setHex(color);
          // intensity of the light 
          this.livingLedLight.intensity = 30;
        }, 300);
   // Turn on light after sometime
        timeout = setTimeout(() => {
          clearInterval(disco_Interval);
          this.livingLed.material.emissive.setHex(0x000000);
          this.livingLedLight.intensity = 0;
        }, 6000);
      }
    } catch (err) { // if there is problem, a error will be shownn
      console.error('error:', err);
    }
  });
}



// Here we will be adding a function for the tv label which will be set into the tv
_addingTVTextLabel() {
  // Here, we will be loading the font
  // Reference - Use of youtube video in setting out this font and this function
  const loader = new THREE.FontLoader();
  loader.load('/static/fonts/helvetiker_regular.typeface.json', (font) => {
    // Creating text geomtry 
    const textGeo = new THREE.TextGeometry('Waiting for data...', {
      font: font, // setting up the font
      size: 0.35,  // setting out the size
      height: 0.05  // setting up the height 
    });
    // setting up text mat, which white 
    const textMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    // combining 
    const textMesh = new THREE.Mesh(textGeo, textMat);
    // setting out the position
    textMesh.position.set(-2.5, 2.1, -8.7); 
    // adding text mesh into scene
    this.scene.add(textMesh);
    // adding tv label
    this.tvLabel = textMesh;
    this.tvFont = font;  // storing the font 
  });
}

_syncTVWithMotion() {
  //Connecting to the MQTT server using Socket.IO.
  const socket = io();
  // setting out the timout
  let timeout = null;
 // listening the mqtt message 
  socket.on('mqtt_message', (data) => {
    try {
      // Convert into javascript  objects 
      const parsed = JSON.parse(data.message);
      // setting out the condition, if pir is true 
      if (parsed.room === 'living' && parsed.component === 'pir' && parsed.value === 1) {
        // Turning the tv screen colour 
        this.tvScreenRoom.material.emissive.setHex(0x2222ff);

        clearTimeout(timeout);
        timeout = setTimeout(() => {
          this.tvScreenRoom.material.emissive.setHex(0x000000); // Turn OFF
        }, 8000); // turning off 8 second later
      }
    } catch (err) { // if there is problem, a error will be shown
      console.error('error:', err);
    }
  });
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




// Reference - Google 
// I have obtained this code from google website, stack overflow
_addKeyboardListenersInput() {
  window.addEventListener('keydown', e => this.keys[e.code] = true); // selecting the mark down the key
  window.addEventListener('keyup', e => this.keys[e.code] = false);  // selecting the mark up the key
}



_addLivingCurtain() {
  const curtainGeometry = new THREE.PlaneGeometry(4, 3.5);
  const curtainMaterial = new THREE.MeshStandardMaterial({
    color: 0x993366, // pink/maroon shade
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9
  });

  this.livingCurtain = new THREE.Mesh(curtainGeometry, curtainMaterial);
  this.livingCurtain.position.set(-5, 2, -9.9); // Adjust near a wall/window
  this.scene.add(this.livingCurtain);
}_addLivingCurtain() {
  const curtainGeometry = new THREE.PlaneGeometry(4, 3.5);
  const curtainMaterial = new THREE.MeshStandardMaterial({
    color: 0x993366, // pink/maroon shade
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9
  });

  this.livingCurtain = new THREE.Mesh(curtainGeometry, curtainMaterial);
  this.livingCurtain.position.set(-5, 2, -9.9); // Adjust near a wall/window
  this.scene.add(this.livingCurtain);
}
_syncCurtainWithMotion() {
  const socket = io();

  socket.on('mqtt_message', (data) => {
    try {
      const parsed = JSON.parse(data.message);
      
      if (parsed.room === 'living' && parsed.component === 'pir' && parsed.value === 1) {
        // Close curtains
        this.livingCurtain.scale.x = 0.1; // Shrink to simulate closing
      } else if (parsed.room === 'living' && parsed.component === 'pir' && parsed.value === 0) {
        // Open curtains
        this.livingCurtain.scale.x = 1; // Fully open
      }

    } catch (err) {
      console.error('Curtain sync error:', err);
    }
  });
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
