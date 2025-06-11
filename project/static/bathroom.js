//bathroom.js
// This is the script for livingroom.js, which manages the Bathroom of the house, such as room, light, camera, player etc 
// Here, we will be importing the three.js
import * as THREE from 'three';
// Here, we will be importing cannon-es 
// CANNON will be used in building the scene in first person, collision, gravity etc.
import * as CANNON from 'https://cdn.skypack.dev/cannon-es';
//  importing MessageHandler from MessageHandler file
import MessageHandler from './MessageHandler.js';
import { audio } from './audio.menu.js';




// Here we will be exporting the class that builds and run the Bathroom .
export class BathroomHouse {
  constructor(container) {
    // Storing into HML Container element
    this.container = container; // We have created into index.htnml 
    // Creating a new three.js scene for the experience for player
    this.scene = new THREE.Scene();
    // Setting up the background colour for the scene, it will be dark background 
    this.scene.background = new THREE.Color(0x000000);
    audio.stopquizSound();
 

    // Setting up the camera for the player, on 75 fov, and depending width and height 
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    // setting up the position of the camera
    const handler = new MessageHandler();

    // I will be here sending the message back to mqttt then esp32 
    // When on-water-button is click 
    document.getElementById('on-water-button').addEventListener('click', () => {
    // sending this message, turning 1
    handler.sendMessageToMQTT(
    'middle',        
    'bathroom',   
    'button',        
    1,               
    'On'  
    );

  
    });

    // When stop-water-button is click
   document.getElementById('stop-water-button').addEventListener('click', () => {
   // sending this message, turning 0
    handler.sendMessageToMQTT(
    'middle',        
    'bathroom',    
    'button',        
    0,               
    'Stoping '  
    );
    

  
    });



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
    // adding the shower to the room
   this._creatingShower_Room();
   // Adding this method for the sync shower button
  this._syncShowerWaterWithButtonHouse();
  // adding the bathroom light
     this._addingBathroomLight(); 
  // a sync bathroom light with button, so we can on and off the light
     this._syncBathroomLightWithButton();
    // Starting the rendering loop 
    this._RenderLoop();

    
  }



// Here, i will be creating method for the livingroon to set out the light inside the room
  _createRoomLights() {
    // Setting out the hemiLightLivingroom in the scene 
    const hemiLightLivingroom = new THREE.HemisphereLight(0xffffff, 0x444444, 0.05); // almost no ambient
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
    const width = 18;
    // setting out the height of the room
    const height = 5.5;
    // setting out the depth of the house
    const depth = 15;
   

   // Here, we just sitting the titles to the rooom
  const floorTexture = new THREE.TextureLoader().load('/static/textures/Bathroom/Tiles030_1K-JPG_Color.jpg');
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
    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xaaaaaa });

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


// Here, i will be creating the small bulb near the ceiling for the house 
_addingBathroomLight() {
  // Here, we will be creating the mesh
  this.bulb = new THREE.Mesh(
    // Siting the bulb shape 
    new THREE.SphereGeometry(0.25, 16, 16),
    // Here we will be setting out the material for the bulb
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x000000,
      emissiveIntensity: 1.5
    })
  );

  // Here, we will be setting the position of the bulb
  this.bulb.position.set(0, 3.8, 0);

  // setting the bulb with point, so we can on and of bulb 
  this.bulbLight = new THREE.PointLight(0xffffcc,0, 0);
  // Setting the position of the bulb light(Point Light)
  this.bulbLight.position.set(0, 5.5, 0); // 5.5 is full ceiling height

  // Here we will be grouping itw
  const group = new THREE.Group();
  // adding the bulb to the room
  group.add(this.bulb);
  // adding the light of the  bulb
  group.add(this.bulbLight);
  // adding the group
  this.scene.add(group);


}

// Here, we will be setting up a function, help us in getting the data and set to the light
// it will be used in turning the light on ad off
// I have used various tools, such as google and external tools in setting up this function. 
// settig out the function
_syncBathroomLightWithButton() {
    // creating a variable, which will be listening the mqttt messages
  const socket = io();
   // a variable to stored timout
  let timeout = null;
 
  // Here the message will be listen up
  socket.on('mqtt_message', (data) => {
    try {
       // converting these messages into the objects, so javascript can understand 
      const parsed = JSON.parse(data.message);

     // Check for bathroom button press
      if (parsed.room === 'bathroom' && parsed.component === 'button' && parsed.value === -1) {
        // Turn ON the bulb
        this.bulb.material.emissive.setHex(0xffffcc);  // warm yellow glow
        this.bulbLight.intensity = 1.7;
      
      

         // This was used mainly if the previous things is running 
        // if previous timer is running then clear, if not 
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => {  // set the timer
          this.bulb.material.emissive.setHex(0x000000);  // off
          this.bulbLight.intensity = 0; 
        }, 6000); // setting out the intensity and the number of second 
      }
       else if (parsed.value === 0) {
    
    this.bulb.material.emissive.setHex(0x000000);
    this.bulbLight.intensity = 0;

    if (timeout) clearTimeout(timeout);
  }
    } catch (err) {
      console.error('Error:', err);
    }
  });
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




// Here we will be setting up shower for the home 
_creatingShower_Room() {
   //  Creating a material that  is metallic-looking , which shows metal part of the shower/
  const material = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.6, roughness: 0.3 });

// I have divided the code into different sections for the bathroom shower
// section one - Pipe, arm and head of the shower
  const pipe_Shower = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6), material);
    // Here, we will be setting off the postion of the shower 
  pipe_Shower.position.set(-8, 2.3, -6.5);

  // Creating the pipe for the shower, using the CylinderGeometry which will be build cylinde shape shower
  const arm_shower = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5), material);
    // Setting out the position of the arm 
  arm_shower.position.set(-7.75, 3.1, -6.5);
  arm_shower.rotation.z = Math.PI / 2;

  // Head
  const head_Shower = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 16), material);
  head_Shower.position.set(-7.5, 3.1, -6.5);

// Section two - Water shower
  const water_Shower = new THREE.Mesh(
     // Here, i will be creating the variable for the water, to show the water, it will be in cylinder shape.
    new THREE.CylinderGeometry(0.03, 0.03, 1),
    // setting up the colour of the water and setting up to the transparent
    new THREE.MeshBasicMaterial({ color: 0x00aaff, transparent: true, opacity: 0.5 })
  );
   // Setting up the position of the water shower
  water_Shower.position.set(-7.5, 2.55, -6.5);
  // Setting up the visiblity of the water, at the moment it is set up to the false.
  // It will be on - when inputing the interaction, and connecting to the sensors.
  water_Shower.visible = false;

  // Save reference to use in sync method
  this.water_Shower = water_Shower;

// section Three - Tub
// Here, we will be using the textureloader to get the texture to the bath on the bathroom
  const textureLoader = new THREE.TextureLoader();
  // we have  used the texture which is based on the tiles, it is retrived from ambientCG
  const tubTexture = textureLoader.load('/static/textures/Bathroom/Tiles132A_1K-JPG_Color.jpg');
  // Creating the tub
  const tub_Shower = new THREE.Mesh(
    // Setting up the box geometry shape
    new THREE.BoxGeometry(5, 1, 1),
    // Applying the colour
    new THREE.MeshStandardMaterial({ map: tubTexture, roughness: 0.4, metalness: 0.1 })
  );
  // Setting up the position of the tub
  tub_Shower.position.set(-7.5, 0.5, -6.5);

  // Group and add to scene
  const group = new THREE.Group();
  group.add(pipe_Shower, arm_shower, head_Shower, water_Shower, tub_Shower);
  // adding in to the scene
  this.scene.add(group);
}



// Here, we will be setting up a function, help us in getting the data and on the water into shower
// it will be used in turning the light on ad off
// I have used various tools, such as google and external tools in setting up this function. 

// Here, i have set up the function
_syncShowerWaterWithButtonHouse() {
    // creating a variable, which will be listening the mqttt messages
  const socket = io();
    // a variable to stored timout
  let timeout = null;
// Here the message will be listen up
  socket.on('mqtt_message', (data) => {
    try {
      // converting these messages into the objects, so javascript can understand 
      const parsed = JSON.parse(data.message);
     // checking the conditon 
      if (parsed.room === 'bathroom' && parsed.component === 'button' && parsed.value === -1) {
        // if it is turn 
        if (!this.water_Shower) return;
      // Turn the water_shower turn 
        this.water_Shower.visible = true;
        audio.playshowerClick(); 

        // Auto turn OFF after 5 seconds
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => {
          this.water_Shower.visible = false;
        }, 5000); // setting out the intensity and the number of second 
      }   else if (parsed.value === 0) {
    
    this.water_Shower.visible = false;
    audio.stopshowerSound(); 

    if (timeout) clearTimeout(timeout);
  }
      
      
      // setting the error 
    } catch (err) {
      console.error('Failed:', err);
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
