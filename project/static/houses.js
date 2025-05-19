// Importing three.js module
import * as THREE from 'three';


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

  // Here we will be setting Method to create wall around the rooms 
  buildroomWalls() {
    const h = this.wallHeight / 2;
    const t = this.wallThickness; // Room Wall thickness 
    const w = this.width; // Room width 
    const d = this.depth; // Romm depth 

   // Here, we will be creating the wall material of room walls.
    const wallMaterialRoom = new THREE.MeshStandardMaterial({ color: 0x888888 });
 
    // Here, we will be defining the four wall, whhich is  left, right, front and back 
    const walls = [
      { w: t, h: this.wallHeight, d: d, x: this.x - w / 2, z: this.z }, // Left
      { w: t, h: this.wallHeight, d: d, x: this.x + w / 2, z: this.z }, // Right
      { w: w, h: this.wallHeight, d: t, x: this.x, z: this.z - d / 2 }, // Front
      { w: w, h: this.wallHeight, d: t, x: this.x, z: this.z + d / 2 }  // Back
    ];
 
    walls.forEach(({ w, h, d, x, z }) => {
      const geo = new THREE.BoxGeometry(w, h, d); // creating BoxGeometry wall
      const mesh = new THREE.Mesh(geo, wallMaterialRoom); // Combining the wall material and the BoxGeometry 

      // Position the wall so it perflectly sit above
      mesh.position.set(x, h / 2, z);

      // Adding the wall  to the scene 
      this.scene.add(mesh);
    });
  }

 
}


// Here we will be setting house class. 
export class HouseBuilding {
  // constructor 
  constructor(scene) { 
    this.scene = scene; // setting to the scene.
    this.houses = []; // Houses.
    this.houseSize = 1300; // setting theHouse size.
    this.HousewallThickness = 30; // setting the HousewallThickness.
    this.houseHeight = 430; // setting the houseHeight.
    this.HousedoorHeight = 400; //setting the HousedoorHeight.
    this.HousedoorWidth = 150;//setting the HousedoorWidth.



  
    



    // Loading the texture for the house and the door.
    const loader = new THREE.TextureLoader(); // Here using the TextureLoader to load the texture.
    // Texture of the outer walls, concertsHouseTexture. 

    // Reference - AmbientCG
    // We have used the AmbientCG to get textures, such as concerete and door.
    this.concertsHouseTexture = loader.load('/static/textures/Asphalt031_1K-JPG_Color.jpg');
     // Texture of the outer doorTexture 
    this.doorTexture = loader.load('/static/textures/Wood037_1K-JPG_Color.jpg');

    [this.concertsHouseTexture, this.doorTexture].forEach(texture => {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(1, 1);
    });
  }





// Building all houses.
  buildAllHouses() {
    const positions = [[-450, -450]]; // Setting out the position 
    const shift_X = 500;
    const shift_Z = 500;
    //	Builds each house and returns ful list
    positions.forEach(([x, z]) => this.addHouse(x + shift_X, z + shift_Z));
    return this.houses;
  }


// Here, we will be building Method to build single house in the scene 
  addHouse(x, z) {
    // setting up the concertsHouseTexture material  for the wall
    const wallMaterial = new THREE.MeshStandardMaterial({ map: this.concertsHouseTexture });
    // Calulcating positioning constants.
    const halfSize = this.houseSize / 2;
    const centerY = this.houseHeight / 2;





    // Reference - I have used google in setting up position of the walls and material 

    // Helper to create a wall
    const createWall = (w, h, d, posX, posY, posZ) => {
      // Here, we will be making wall material and setting up to BoxGeometry
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMaterial);
      // setting off wall position 
      mesh.position.set(posX, posY, posZ);
      // adding mesh to scene 
      this.scene.add(mesh);
      // returning to the mesh
      return mesh;
    };













    // Here, we will be creating outer walls of the house.
    // This will be outer wall of the house 
    // Setting of left side wall of  the house, with thickness, height and position 
    const leftHouseWall = createWall(this.HousewallThickness, this.houseHeight, this.houseSize, x - halfSize, centerY, z);
     // Setting of right side wall of  the house, with thickness, height and position 
    const rightHouseWall = createWall(this.HousewallThickness, this.houseHeight, this.houseSize, x + halfSize, centerY, z);
    // Setting of back side wall of  the house, with thickness, height and position 
    const backHouseWall = createWall(this.houseSize, this.houseHeight, this.HousewallThickness, x, centerY, z - halfSize);



      // Setting of left front wall of  the house, with thickness, height and position 
    const frontHouseWallLeft = createWall((this.houseSize - this.HousedoorWidth) / 2 - 10, this.houseHeight, this.HousewallThickness, x - (this.HousedoorWidth / 2 + (this.houseSize - this.HousedoorWidth) / 4), centerY, z + halfSize);
    // Setting of  right front wall of  the house, with thickness, height and position 
    const frontHouseWallRight = createWall((this.houseSize - this.HousedoorWidth) / 2 - 10, this.houseHeight, this.HousewallThickness, x + (this.HousedoorWidth / 2 + (this.houseSize - this.HousedoorWidth) / 4), centerY, z + halfSize);


   // Rooms
   // Creating the Rooms inside House 
   // Here, we have define 3 variable for room, setting the position, the colour and name of the room.
    const bathroom = new Room(this.scene, 'Bathroom', x - 280, z - 360, 700, 540, 0x87CEEB); // Bathroom
    const bedroom = new Room(this.scene, 'Bedroom', x - 280, z + 280, 700, 700, 0xE6E6FA); // Bedroom
    const kitchen  = new Room(this.scene, 'Kitchen',  x + 350, z + 0, 550, 1251, 0x90EE90); // 



    // Here, we will be creating variable, setting position, and setting up the colour of the door.
    // setting up the variable of door, and setting of the mesh of the door 
    const door = new THREE.Mesh(

      // Creating BoxGeometry, Door shape 
      new THREE.BoxGeometry(this.HousedoorWidth, this.HousedoorHeight, 5),
      new THREE.MeshStandardMaterial({ map: this.doorTexture })
    );
    // placing  the door at the front of the house
    door.position.set(x, this.HousedoorHeight / 2, z + halfSize + 1);

    // adding the door to the scene 
    this.scene.add(door);

  
  
  }
}

