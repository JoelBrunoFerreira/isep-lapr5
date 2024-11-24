// DoorFrame.js
import * as THREE from "three";
import * as TWEEN from "three/addons/libs/tween.module.js";
import { GUI } from "three/addons/libs/lil-gui.module.min.js";

export default class DoorFrame {
  constructor() {
    this.doorSize = { width: 0.654, height: 1.686, depth: 0.035, gap: 0.0465 };
    this.frameSize = { width: 1.5, height: 1.788, depth: 0.045 };
    this.door1 = null;
    this.door2 = null;
    this.tween1 = null;
    this.tween2 = null;
    this.state1 = "close";
    this.state2 = "close";
    this.mesh = null;
    this.root = new THREE.Group();  // Add root group to hold all parts of the door frame
  }

  createFrameAndDoors(scene) {
    // Create the frame material
    const sideMaterial = new THREE.MeshBasicMaterial({ color: 0x696969 });

    // Create the frame geometry
    let geometry = new THREE.BoxGeometry(this.frameSize.width, this.frameSize.height, this.frameSize.depth);
    let texture = new THREE.TextureLoader().load("./textures/frame_front.png");
    texture.colorSpace = THREE.SRGBColorSpace;
    
    let frontMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, map: texture });
    frontMaterial.transparent = true;

    texture = new THREE.TextureLoader().load("./textures/frame_back.png");
    texture.colorSpace = THREE.SRGBColorSpace;
    let backMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, map: texture });
    backMaterial.transparent = true;

    // Create a frame mesh
    this.mesh = new THREE.Mesh(geometry, [sideMaterial, sideMaterial, sideMaterial, sideMaterial, frontMaterial, backMaterial]);
    this.root.add(this.mesh); // Add the frame mesh to the root group
    scene.add(this.root); // Add the root group to the scene

    // Create the door geometry
    geometry = new THREE.BoxGeometry(this.doorSize.width, this.doorSize.height, this.doorSize.depth);
    texture = new THREE.TextureLoader().load("./textures/door_front.png");
    texture.colorSpace = THREE.SRGBColorSpace;
    frontMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, map: texture });
    
    texture = new THREE.TextureLoader().load("./textures/door_back.png");
    texture.colorSpace = THREE.SRGBColorSpace;
    backMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, map: texture });

    // Create door meshes
    let doorMesh = new THREE.Mesh(geometry, [sideMaterial, sideMaterial, sideMaterial, sideMaterial, frontMaterial, backMaterial]);
    doorMesh.translateX(this.doorSize.width);
    doorMesh.translateY(-this.doorSize.gap);
    doorMesh.position.set(0.323, -0.04, 0);

    // Create door groups for two doors
    this.door1 = new THREE.Group();
    this.door1.add(doorMesh);
    this.door1.translateX(-this.doorSize.width);

    this.door2 = this.door1.clone();
    this.door2.position.set(0, 0, 0);
    this.door2.translateX(this.doorSize.width);
    this.door2.rotateY(Math.PI);

    // Add both doors to the root group
    this.root.add(this.door1);
    this.root.add(this.door2);

    // Create and configure two tweens for both doors
    this.tween1 = new TWEEN.Tween(this.door1.rotation);
    this.tween2 = new TWEEN.Tween(this.door2.rotation);

    // GUI for controlling the doors
    const gui = new GUI();
    const actions = {
      open: () => {
        if (this.state1 !== "open" && this.state2 !== "open") {
          this.state1 = "open";
          this.state2 = "open";
          this.tween1.stop();
          this.tween2.stop();
          this.tween1.to({ y: Math.PI / 2.0 }, 2000 * (1.0 - this.door1.rotation.y / (Math.PI / 2.0)));
          this.tween2.to({ y: Math.PI / 2.0 }, 2000 * (1.0 - this.door2.rotation.y / (Math.PI / 2.0)));
          this.tween1.startFromCurrentValues();
          this.tween2.startFromCurrentValues();
        }
      },
      stop: () => {
        this.state1 = "stop";
        this.state2 = "stop";
        this.tween1.stop();
        this.tween2.stop();
      },
      close: () => {
        if (this.state1 !== "close" && this.state2 !== "close") {
          this.state1 = "close";
          this.state2 = "close";
          this.tween1.stop();
          this.tween2.stop();
          this.tween1.to({ y: 0.0 }, 2000 * this.door1.rotation.y / (Math.PI / 2.0));
          this.tween2.to({ y: 0.0 }, 2000 * this.door2.rotation.y / (Math.PI / 2.0));
          this.tween1.startFromCurrentValues();
          this.tween2.startFromCurrentValues();
        }
      }
    };

    gui.add(actions, "open");
    gui.add(actions, "stop");
    gui.add(actions, "close");
  }

  // Scale the entire DoorFrame object
  scale(scalingFactor) {
    this.root.scale.set(scalingFactor, scalingFactor, scalingFactor);
  }

  animate() {
    TWEEN.update();
  }
}
