import * as THREE from "three";

export default class PickHelper {
    constructor() {
        this.raycaster = new THREE.Raycaster();
        this.pickedObject = null;
        this.pickedObjectSavedColor = null;
    }

    pick(normalizedPosition, scene, camera) {
        // Restore the previous object's color if there is one
        if (this.pickedObject) {
            this.pickedObject.material.emissive.setHex(this.pickedObjectSavedColor);
            this.pickedObject = null;
        }

        // Cast a ray from the camera to the normalized position
        this.raycaster.setFromCamera(normalizedPosition, camera);

        // Get the list of objects the ray intersects
        const intersectedObjects = this.raycaster.intersectObjects(scene.children, true);
        if (intersectedObjects.length) {
            // Pick the first object and save its emissive color
            this.pickedObject = intersectedObjects[0].object;
            this.pickedObjectSavedColor = this.pickedObject.material.emissive.getHex();
            this.pickedObject.material.emissive.setHex(0xff0000); // Highlight the object
        }
    }
}
