// This script will be used in sounding throughout the game 

// Class for the audio 
export class AudioManagerRoom {
  constructor() { // constructor for the class
    // creating the new Howl objects and storing it 
    this.planetPageSound = new Howl({
    // setting the locationn where the actual audio
      src: ['/static/Audio/752124__andrewkn__ambient-pad-soundscape.wav'],
      // setting out the loop
      loop: true,
      // setting out the voume
      volume: 0.5, 
    });

// Here, we will be adding button noise
this.buttonClickSoundHouse = new Howl({
    // setting up the volume  and src
      src: ['/static/Audio/ui-button-click-5-327756.mp3'],
      volume: 1.0,
    });

  // Here, we will be adding button noise
this.showerClickSoundHouse = new Howl({
    // setting up the volume  and src
      src: ['/static/Audio/ui-button-click-5-327756.mp3'],
      volume: 1.0,
    });


    


  }
 // creating a method, for the noise, for the main menu page
  playplanetPageSound() {
    // setting if statment, if sound is already play
    if (!this.planetPageSound.playing()) {
    // if not, play the noise
      this.planetPageSound.play();
    }
  }
// stoping the noise
  stopplanetPageSound() {
    this.planetPageSound.stop();
  }

  // Adding the button
  playButtonClick() {
    this.buttonClickSoundHouse.play();
  }

   playshowerClick() {
    this.showerClickSoundHouse.play();
  }

   stopshowerSound() {
    this.showerClickSoundHouse.stop();
  }













}
// exporting the manger 
export const audio = new AudioManagerRoom();