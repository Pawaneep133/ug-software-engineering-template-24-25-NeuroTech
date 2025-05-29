// HouseContainer.js

import * as THREE from 'three';
import { HouseBuilding } from './house.js'; // Make sure path is correct

export class HouseContainer {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0d0d1a);

    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      1,
      20000
    );
    this.camera.position.set(6000, 2000, 4000);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    this._addLights();
    this._createGround();

    // This is where you bring in house.js logic
    new HouseBuilding(this.scene).buildAllHouses();

    this._renderLoop();
  }

  _addLights() {
    const light = new THREE.DirectionalLight(0xffffff);
    light.position.set(3000, 4000, 3000);
    this.scene.add(light);

    const amb = new THREE.AmbientLight(0x808080, 2);
    this.scene.add(amb);
  }

  _createGround() {
    const radius = 900;
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 64),
      new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.8, metalness: 0.3 })
    );
    ground.rotation.x = -Math.PI / 2;
    this.scene.add(ground);
  }

  _renderLoop = () => {
    requestAnimationFrame(this._renderLoop);
    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    this.renderer.dispose();
    if (this.container.contains(this.renderer.domElement)) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}