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
            directionalLight,
            spotLight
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

        /*/Create the spotlight w/helper
        this.object.spotLight = new THREE.SpotLight(spotLight.color, spotLight.intensity, spotLight.distance, spotLight.angle, spotLight.penumbra, 2);
        this.object.spotLight.position.set(spotLight.position.x, spotLight.position.y, spotLight.position.z);
        this.object.spotLight.castShadow = true;
        this.object.spotLight.target.position.set(0, 0, 0);
        this.object.spotLight.target.updateMatrixWorld();
        this.object.add(this.object.spotLight);

        this.object.spotLightHelper = new THREE.SpotLightHelper(this.object.spotLight);
        this.object.add(this.object.spotLightHelper);*/

    }
}
