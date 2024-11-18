import * as THREE from "three";
import * as TWEEN from "three/addons/libs/tween.module.js";

/*
 * parameters = {
 *   doorTextureUrl: String,      // URL for door front texture
 *   doorBackTextureUrl: String,  // URL for door back texture
 *   roughnessTextureUrl: String, // URL for roughness map texture
 *   size: Object,                // Door size and gap (width, height, depth, gap)
 * }
 */

export default class Door {
    constructor(parameters) {
        console.log("Received parameters:", parameters);
        if (!parameters) throw new Error("Missing parameters object!");
        for (const [key, value] of Object.entries(parameters)) {
            this[key] = value;
        }

        // Load front material with textures
        this.frontMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.1,
            roughness: 0.9
        });
        this.loadTexture(this.doorTextureUrl, (loadedTexture) => {
            loadedTexture.colorSpace = THREE.SRGBColorSpace;
            this.frontMaterial.map = loadedTexture;
        });
        this.loadTexture(this.roughnessTextureUrl, (loadedRoughness) => {
            this.frontMaterial.roughnessMap = loadedRoughness;
        });

        // Load back material with textures
        this.backMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.1,
            roughness: 0.9
        });
        this.loadTexture(this.doorBackTextureUrl, (loadedTexture) => {
            loadedTexture.colorSpace = THREE.SRGBColorSpace;
            this.backMaterial.map = loadedTexture;
        });

        // Initialize door geometry and mesh
        const geometry = new THREE.BoxGeometry(this.size.width, this.size.height, this.size.depth);
        const sideMaterial = new THREE.MeshStandardMaterial({ color: 0x696969 });
        this.mesh = new THREE.Mesh(geometry, [sideMaterial, sideMaterial, sideMaterial, sideMaterial, this.frontMaterial, this.backMaterial]);
        this.mesh.translateX(this.size.width);
        this.mesh.translateY(-this.size.gap);
        this.mesh.position.set(0.323, -0.04, 0);

        // Set up two doors
        this.door1 = new THREE.Group();
        this.door1.add(this.mesh);
        this.door1.translateX(-this.size.width);

        this.door2 = this.door1.clone();
        this.door2.position.set(0, 0, 0);
        this.door2.translateX(this.size.width);
        this.door2.rotateY(Math.PI);

        // Tween setup
        this.state1 = "close";
        this.state2 = "close";
        this.tween1 = new TWEEN.Tween(this.door1.rotation);
        this.tween2 = new TWEEN.Tween(this.door2.rotation);
    }

    addToScene(scene) {
        scene.add(this.door1);
        scene.add(this.door2);
    }

    openDoors() {
        if (this.state1 !== "open" && this.state2 !== "open") {
            this.state1 = "open";
            this.state2 = "open";
            this.tween1.stop().to({ y: Math.PI / 2.0 }, 2000 * (1.0 - this.door1.rotation.y / (Math.PI / 2.0))).startFromCurrentValues();
            this.tween2.stop().to({ y: Math.PI / 2.0 }, 2000 * (1.0 - this.door2.rotation.y / (Math.PI / 2.0))).startFromCurrentValues();
        }
    }

    closeDoors() {
        if (this.state1 !== "close" && this.state2 !== "close") {
            this.state1 = "close";
            this.state2 = "close";
            this.tween1.stop().to({ y: 0 }, 2000 * this.door1.rotation.y / (Math.PI / 2.0)).startFromCurrentValues();
            this.tween2.stop().to({ y: 0 }, 2000 * this.door2.rotation.y / (Math.PI / 2.0)).startFromCurrentValues();
        }
    }

    // Helper method to load textures
    loadTexture(url, onLoadCallback) {
        const loader = new THREE.TextureLoader();
        loader.load(
            url,
            (texture) => onLoadCallback(texture),
            undefined,
            (error) => console.error(`Error loading texture from ${url}:`, error)
        );
    }

    update() {
        TWEEN.update();
    }
}
