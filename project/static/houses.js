// Importing three.js module
import * as THREE from 'three';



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

