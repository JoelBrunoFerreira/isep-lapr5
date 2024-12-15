import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createOrbitControls(camera, rendererDomElement) {
    const controls = new OrbitControls(camera, rendererDomElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    controls.screenSpacePanning = false;
    controls.maxPolarAngle = Math.PI / 2;

    controls.mouseButtons.LEFT = THREE.MOUSE.PAN;
    controls.mouseButtons.MIDDLE = THREE.MOUSE.DOLLY;
    controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;

    controls.minDistance = 1.5;
    controls.maxDistance = 30;

    return controls;
}
