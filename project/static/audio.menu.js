// This script will be used in sounding throughout the game 

// Class for the audio 
export class AudioManagerRoom {
  constructor() { // constructor for the class
    // creating the new Howl objects and storing it 
    this.planetPageSound = new Howl({
    // setting the locationn where the actual audio
      src: ['/static/Audio/740582__neko_4444__melody-for-something-mysterious.wav'],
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


// Here, i will be adding discoSound
this.discoSound = new Howl({
    // setting up the volume  and src
      src: ['/static/Audio/706284__ztidlen__discoiasound-discogenre-15.mp3'],
      volume: 1.0,
    });

// Here, i will be adding quizzSound
this.quizzSound = new Howl({
    // setting up the volume  and src
      src: ['/static/Audio/220060__portwain__quiz-game-music-loop-bpm-90.wav'],
      volume: 1.0,
    }); 

// Here, i will be adding showersound
this.showersound = new Howl({
    // setting up the volume  and src
      src: ['/static/Audio/382902__daphne_in_wonderland__bathroom-water-leak-01.wav'],
      volume: 5.0,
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
  // Adding the disco
   playdiscoClick() {
    this.discoSound.play();
  }
  // stoping the disco sound

   stopdiscoSound() {
    this.discoSound.stop();
  }
    // Adding the quizz sound
  playquizClick() {
    this.quizzSound.play();
  }
  // stoping the quizz sound
   stopquizSound() {
    this.quizzSound.stop();
  }
  // Adding the shower sound
 playshowerClick() {
    this.showersound.play();
  }
// stoping  the shower sound
   stopshowerSound() {
    this.showersound.stop();
  }












}
// exporting the manger 
export const audio = new AudioManagerRoom();