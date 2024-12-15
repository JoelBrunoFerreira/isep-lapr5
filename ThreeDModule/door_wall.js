import * as THREE from "three";
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/*
 * parameters = {
 *  texture1: String, // Texture for front left wall face
 *  texture2: String, // Texture for rear left wall face
 *  texture3: String, // Texture for upper wall front face
 *  texture4: String, // Texture for upper wall rear face
 *  doorParams: Object // Parameters for the Door instance
 * }
 */

export default class DoorWall {
    constructor(parameters) {
        // Assign parameters to this instance
        for (const [key, value] of Object.entries(parameters)) {
            this[key] = value;
        }

        // Load textures
        const texture1 = new THREE.TextureLoader().load(this.texture1);
        const texture2 = new THREE.TextureLoader().load(this.texture2);
        const texture3 = new THREE.TextureLoader().load(this.texture3);
        const texture4 = new THREE.TextureLoader().load(this.texture4);
        this.sideMaterial = new THREE.MeshStandardMaterial({ color: 0x6b554b });
        texture1.colorSpace = THREE.SRGBColorSpace;
        texture1.magFilter = THREE.LinearFilter;
        texture1.minFilter = THREE.LinearMipmapLinearFilter;

        // Create the wall object group
        this.object = new THREE.Group();

        // Create left and right wall faces with textures
        this.createWallFace(-0.75, 0.5, texture1, texture2); // Left wall
        this.createWallFace(0.75, 0.5, texture1, texture2);  // Right wall

        // Create the upper door wall face
        this.createUpperWallFace(0, 0.95, texture3, texture4);

        // Instantiate and add the Door
        this.loadModel();
    }

    createWallFace(x, y, texture, texture2) {
        let geometry = new THREE.BoxGeometry(0.5, 1.0, 0.03);
        let frontMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, map: texture });
        frontMaterial.colorSpace = THREE.SRGBColorSpace;
        frontMaterial.magFilter = THREE.LinearFilter;
        frontMaterial.minFilter = THREE.LinearMipmapLinearFilter;
        let backMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, map: texture2 });
        backMaterial.colorSpace = THREE.SRGBColorSpace;
        backMaterial.magFilter = THREE.LinearFilter;
        backMaterial.minFilter = THREE.LinearMipmapLinearFilter;
        let face = new THREE.Mesh(geometry, [this.sideMaterial, this.sideMaterial, this.sideMaterial, this.sideMaterial, frontMaterial, backMaterial]);
        face.position.set(x, y, 0);
        face.castShadow = true;
        face.receiveShadow = true;
        this.object.add(face);
    }

    createUpperWallFace(x, y, texture, texture2) {
        // Upper wall face
        let geometry = new THREE.BoxGeometry(1.0, 0.10, 0.03);
        let frontMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, map: texture });
        frontMaterial.colorSpace = THREE.SRGBColorSpace;
        frontMaterial.magFilter = THREE.LinearFilter;
        frontMaterial.minFilter = THREE.LinearMipmapLinearFilter;
        let backMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, map: texture2 });
        backMaterial.colorSpace = THREE.SRGBColorSpace;
        backMaterial.magFilter = THREE.LinearFilter;
        backMaterial.minFilter = THREE.LinearMipmapLinearFilter;
        let face = new THREE.Mesh(geometry, [this.sideMaterial, this.sideMaterial, this.sideMaterial, this.sideMaterial, frontMaterial, backMaterial]);
        face.position.set(x, y, 0);
        face.castShadow = true;
        face.receiveShadow = true;
        this.object.add(face);
    }

    loadModel() {
        const gltfLoader = new GLTFLoader();
        gltfLoader.load("./models/gltf/double_doors/scene.gltf", (gltf) => {
            const gltfScene = gltf.scene;
            gltfScene.scale.set(0.0031, 0.00261, 0.0025);
            gltfScene.rotateY(Math.PI);
            this.object.add(gltfScene);
            //console.log("Model loaded successfully");
        });
    }

}
