import * as THREE from "three";

/*
 * parameters = {
 *  textureUrl: String,
 *  textureRoughnessUrl: String,
 *  size: Vector2
 * }
 */

export default class Floor {
    constructor(parameters) {
        // Initialize the object properties from the passed parameters
        for (const [key, value] of Object.entries(parameters)) {
            this[key] = value;
        }

        this.material = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.1,
            roughness: 0.9
        });

        // Main texture:
        this.loadTexture(this.textureUrl, (loadedTexture) => {
            loadedTexture.colorSpace = THREE.SRGBColorSpace;
            loadedTexture.wrapS = THREE.RepeatWrapping;
            loadedTexture.wrapT = THREE.RepeatWrapping;
            loadedTexture.repeat.set(this.size.width * 2, this.size.height * 2);
            loadedTexture.magFilter = THREE.LinearFilter;
            loadedTexture.minFilter = THREE.LinearMipmapLinearFilter;

            // Apply the loaded color texture to the material
            this.material.map = loadedTexture;
        });

        this.loadTexture(this.textureRoughnessUrl, (loadedRoughness) => {
            loadedRoughness.wrapS = THREE.RepeatWrapping;
            loadedRoughness.wrapT = THREE.RepeatWrapping;
            loadedRoughness.repeat.set(this.size.width * 2, this.size.height * 2);  // Adjust roughness texture repeat

            // Apply roughness map to material after the roughness texture is loaded
            this.material.roughnessMap = loadedRoughness;

            // Log when the roughness texture is loaded
            //console.log('Roughness texture loaded');
        });

        // Create a geometry for the floor (plane)
        const geometry = new THREE.PlaneGeometry(this.size.width, this.size.height);

        // Create the mesh object (floor) with geometry and material
        this.object = new THREE.Mesh(geometry, this.material);

        // Rotate the floor to be horizontal
        this.object.rotateX(-Math.PI / 2.0);

        // Enable/disable shadows
        this.object.castShadow = false;   // Floor doesn't cast shadows
        this.object.receiveShadow = true; // Floor receives shadows
    }

    // Helper method to load a texture and apply it to a callback function
    loadTexture(url, onLoadCallback) {
        const loader = new THREE.TextureLoader();
        loader.load(
            url,
            (texture) => {
                // Execute the callback once the texture is loaded
                onLoadCallback(texture);
            },
            undefined,
            (error) => {
                // Handle any errors during loading
                console.error(`Error loading texture from ${url}:`, error);
            }
        );
    }
}
