/**
 *  @file    sketch.js
 *  @author  Corey Ford
 *  @date    March 2025
 *  @version 1.0
 *
 *  @section DESCRIPTION
 *
 *  P5js sketch entry point.
 *
 */
'use strict';

let messageHandler;

/**
 * Initializes the canvas and the message handler.
 */
window.setup = function() {
  createCanvas(620, 420);
  messageHandler = new MessageHandler();
  messageHandler.sendMessageToMQTT('middle', 'bathroom', 'led', 0, 'your own information message here');
};

/**
 * Determines the fill color based on the room's LED status.
 * @param {string} room The room name (e.g., 'bathroom', 'bedroom').
 */
function getLEDForRoom(room) {
  const msg = messageHandler.getMostRecentValueForComponent('led', room);
  fill(msg ? 'yellow' : 'navy');
}

/**
 * Continuously draws shapes and updates the display.
 */
window.draw = function() {
  background(200);
  strokeWeight(5);
  stroke('brown');

  const rooms = [
    { name: 'bathroom', x: 10, y: 10, w: 200, h: 150 },
    { name: 'bedroom', x: 10, y: 110, w: 200, h: 250 },
    { name: 'living', x: 210, y: 10, w: 400, h: 350 },
    { name: 'front', x: 210, y: 360, w: 400, h: 50 },
  ];

  rooms.forEach(({ name, x, y, w, h }) => {
    getLEDForRoom(name);
    rect(x, y, w, h);
  });
};
