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
}
// exporting the manger 
export const audio = new AudioManagerRoom();