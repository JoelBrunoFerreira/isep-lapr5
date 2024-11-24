import * as THREE from "three";

/*
 * parameters = {
 *  textureUrl: String
 * }
 */

export default class Wall {
    constructor(parameters) {
        for (const [key, value] of Object.entries(parameters)) {
            this[key] = value;
        }

        // Create a texture
        const texture = new THREE.TextureLoader().load(this.textureUrl);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.magFilter = THREE.LinearFilter;
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        const texture2 = new THREE.TextureLoader().load(this.textureUrl2);
        texture2.colorSpace = THREE.SRGBColorSpace;
        texture2.magFilter = THREE.LinearFilter;
        texture2.minFilter = THREE.LinearMipmapLinearFilter;
        
        this.sideMaterial = new THREE.MeshStandardMaterial({ color: 0x6b554b });

        // Create a group of objects
        this.object = new THREE.Group();

        // Create the front face (a rectangle) - DOUBLE THE WIDTH
        let geometry = new THREE.BoxGeometry(2.0, 1.0, 0.03);
        let frontMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, map: texture });
        let backMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, map: texture2 });
        let face = new THREE.Mesh(geometry,[this.sideMaterial, this.sideMaterial, this.sideMaterial, this.sideMaterial, frontMaterial, backMaterial]);
        face.position.set(0.0, 0.0, 0);
        face.castShadow = true;
        face.receiveShadow = true;
        this.object.add(face);
    }
}
