import * as THREE from 'three';

/*
 * parameters = {
 *  ambientLight: { color: Integer, intensity: Float },
 *  pointLight1: { color: Integer, intensity: Float, distance: Float, position: Vector3 },
 *  pointLight2: { color: Integer, intensity: Float, distance: Float, position: Vector3 },
 *  spotLight: { color: Integer, intensity: Float, distance: Float, angle: Float, penumbra: Float, position: Vector3, direction: Vector3 }
 * }
 */

export default class Lights {
    constructor(parameters) {
        // Destructure parameters for clarity and easier access
        const {
            ambientLight,
            directionalLight
        } = parameters;

        // Create a group of objects to hold the lights
        this.object = new THREE.Group();

        // Create the ambient light
        this.object.ambientLight = new THREE.AmbientLight(ambientLight.color, ambientLight.intensity);
        this.object.add(this.object.ambientLight);

        //Create the directional light w/helper
        this.object.directionalLight = new THREE.DirectionalLight(directionalLight.color, directionalLight.intensity);
        this.object.directionalLight.position.set(directionalLight.position.x, directionalLight.position.y, directionalLight.position.z);
        this.object.directionalLight.castShadow = true;
        this.object.add(this.object.directionalLight);
        
        //this.object.directionalHelper = new THREE.DirectionalLightHelper( this.object.directionalLight);
        //this.object.add(this.object.directionalHelper);

    }
}
