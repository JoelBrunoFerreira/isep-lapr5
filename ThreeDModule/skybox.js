import * as THREE from "three";

export default class Skybox {
    constructor() {
        this.materials = this.createMaterials();
        this.cube = new THREE.BoxGeometry(512, 512, 512);
        this.skybox = new THREE.Mesh(this.cube, this.materials);
    }

    createMaterials() {
        const textures = [
            './textures/skybox/divine_ft.jpg', // front
            './textures/skybox/divine_bk.jpg', // back
            './textures/skybox/divine_up.jpg', // up
            './textures/skybox/divine_dn.jpg', // down
            './textures/skybox/divine_rt.jpg', // right
            './textures/skybox/divine_lf.jpg', // left
        ];

        const materials = textures.map(texture => {
            const textureLoader = new THREE.TextureLoader();
            return new THREE.MeshBasicMaterial({ map: textureLoader.load(texture) });
        });

        materials.forEach(material => material.side = THREE.BackSide);

        return materials;
    }

    // Expose the skybox object
    get object() {
        return this.skybox;
    }
}
