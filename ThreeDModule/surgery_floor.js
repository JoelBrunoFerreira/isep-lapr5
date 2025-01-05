// Thumb Raiser - JPP 2021, 2022, 2023
// 3D modeling
// 3D models importing
// Perspective and orthographic projections
// Viewing
// Linear and affine transformations
// Lighting and materials
// Shadow projection
// Fog
// Texture mapping
// User interaction

import * as THREE from "three";
import * as TWEEN from 'https://unpkg.com/@tweenjs/tween.js@23.1.3/dist/tween.esm.js'
import Stats from "three/addons/libs/stats.module.js";
import { generalData, layoutData, playerData, lightsData } from "./default_data.js";
import { merger } from "./merger.js";
import Floor_layout from "./floor_layout.js";
import Player from "./player.js";
import Lights from "./lights.js";
import UserInterface from "./user_interface.js";
import Skybox from "./skybox.js";
import { createOrbitControls } from './orbit_controls_setup.js';

/*
 * generalParameters = {
 *  setDevicePixelRatio: Boolean
 * }
 *
 * layoutParameters = {
 *  url: String,
 *  credits: String,
 *  scale: Vector3
 * }
 *
 * playerParameters = {
 *  url: String,
 *  credits: String,
 *  scale: Vector3,
 *  walkingSpeed: Float,
 *  initialDirection: Float,
 *  turningSpeed: Float,
 *  runningFactor: Float,
 *  keyCodes: { fixedView: String, firstPersonView: String, thirdPersonView: String, topView: String, viewMode: String, userInterface: String, miniMap: String, help: String, statistics: String, run: String, left: String, right: String, backward: String, forward: String, jump: String, yes: String, no: String, wave: String, punch: String, thumbsUp: String }
 * }
 *
 * lightsParameters = {
 *  ambientLight: { color: Integer, intensity: Float },
 *  pointLight1: { color: Integer, intensity: Float, range: Float, position: Vector3 },
 *  pointLight2: { color: Integer, intensity: Float, range: Float, position: Vector3 },
 *  spotLight: { color: Integer, intensity: Float, range: Float, angle: Float, penumbra: Float, position: Vector3, direction: Float }
 * }
 */

let camera, controls;

export default class SurgeryFloor {
    constructor(generalParameters, layoutParameters, playerParameters, lightsParameters) {
        try {
            this.generalParameters = merger({}, generalData, generalParameters);
            this.layoutParameters = merger({}, layoutData, layoutParameters);
            this.playerParameters = merger({}, playerData, playerParameters);
            this.lightsParameters = merger({}, lightsData, lightsParameters);

            //PICKING
            this.raycaster = new THREE.Raycaster(); // Raycaster for picking
            this.mouse = new THREE.Vector2();       // Mouse position

            // Create a 3D scene
            this.scene3D = new THREE.Scene();

            // Skybox
            this.skybox = new Skybox();
            this.scene3D.add(this.skybox.object);

            // Create the layout
            this.layout = new Floor_layout(this.layoutParameters);
            console.log("Tables", this.layout.tables);

            // Create the player
            this.player = new Player(this.playerParameters);

            // Create the lights
            this.lights = new Lights(this.lightsParameters);

            //SPOTLIGHT
            const spotLightParams = this.lightsParameters.spotLight;
            this.spotLight = new THREE.SpotLight(spotLightParams.color, spotLightParams.intensity, spotLightParams.distance, spotLightParams.angle, spotLightParams.penumbra, spotLightParams.decay);
            this.spotLight.position.set(spotLightParams.position.x, spotLightParams.position.y, spotLightParams.position.z);
            this.spotLight.shadow = true;
            this.scene3D.add(this.spotLight);
            this.scene3D.add(this.spotLight.target);
            //npthis.spotLightHelper = new THREE.SpotLightHelper(this.spotLight);
            //this.scene3D.add(this.spotLightHelper);

            // Create the statistics and make its node invisible
            this.statistics = new Stats();
            this.statistics.dom.style.visibility = "hidden";
            document.body.appendChild(this.statistics.dom);

            // Create a renderer and turn on shadows in the renderer
            this.renderer = new THREE.WebGLRenderer({ antialias: true });
            if (this.generalParameters.setDevicePixelRatio) {
                this.renderer.setPixelRatio(window.devicePixelRatio);
            }
            this.renderer.autoClear = false;
            this.renderer.shadowMap.enabled = false;
            this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            document.body.appendChild(this.renderer.domElement);

            // Camera setup
            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, 5, 5);

            controls = new createOrbitControls(camera, this.renderer.domElement);

            // Get and configure the panel's <div> elements
            this.helpPanel = document.getElementById("help-panel");
            this.helpPanel.style.visibility = "hidden";
            this.subwindowsPanel = document.getElementById("subwindows-panel");
            this.userInterfaceCheckBox = document.getElementById("user-interface");
            this.userInterfaceCheckBox.checked = true;
            this.helpCheckBox = document.getElementById("help");
            this.helpCheckBox.checked = false;
            this.statisticsCheckBox = document.getElementById("statistics");
            this.statisticsCheckBox.checked = false;

            // Build the help panel
            this.buildHelpPanel();

            // Register the event handler to be called on window resize
            window.addEventListener("resize", event => this.windowResize(event));

            // Register the event handler to be called on key down
            document.addEventListener("keydown", event => this.keyChange(event, true));

            // Register the event handler to be called on key release
            document.addEventListener("keyup", event => this.keyChange(event, false));

            // Register the event handler to be called on context menu
            this.renderer.domElement.addEventListener("contextmenu", event => this.contextMenu(event));

            // Register the event handler to be called on select, input number, or input checkbox change
            this.userInterfaceCheckBox.addEventListener("change", event => this.elementChange(event));
            this.helpCheckBox.addEventListener("change", event => this.elementChange(event));
            this.statisticsCheckBox.addEventListener("change", event => this.elementChange(event));

            this.activeElement = document.activeElement;

            // Add an event listener for mouse clicks
            this.renderer.domElement.addEventListener("click", this.onMouseClick.bind(this));
            this.selectedObject = null; // Keep track of the currently selected object
            this.animationMixer = null; // Optional: To manage animations if needed

            this.selectedTable = null;
            this.tableInfoOverlay = document.getElementById('table-info-overlay');
            if (!this.tableInfoOverlay) {
                console.error('Table info overlay element not found!');
            }
            
            const closeButton = document.getElementById('close-info');
            if (closeButton) {
                closeButton.addEventListener('click', () => {
                    this.tableInfoOverlay.style.display = 'none';
                });
            }

        } catch (error) {
            alert(error.message);
        }
    }
    

    onMouseClick(event) {
        // Calculate mouse position in normalized device coordinates (-1 to +1)
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Update the raycaster with the mouse position and camera
        this.raycaster.setFromCamera(this.mouse, camera);

        // Find intersected objects
        const intersects = this.raycaster.intersectObjects(this.scene3D.children, true);

        if (intersects.length === 0 || intersects.length !== 7) {
            if (this.tableInfoOverlay) {
                this.tableInfoOverlay.style.display = 'none';
            }
            
            this.selectedTable = null;
            
            const helpPanel = document.getElementById('help-panel');
            if (this.helpCheckBox && this.helpCheckBox.checked) {
                helpPanel.style.visibility = 'visible';
            }
            
            return;
        }

        if (intersects.length > 0 && intersects.length == 7) {
            const pickedObject = intersects[0].object;

            let tableObject = pickedObject;
            while (tableObject.parent && !tableObject.userData.isMedicalTable) {
                tableObject = tableObject.parent;
            }

            if (tableObject.userData.isMedicalTable) {
                this.selectedTable = tableObject;
                const helpPanel = document.getElementById('help-panel');
                helpPanel.style.visibility = 'hidden';
            } else {
                this.selectedTable = null;
                if (this.helpCheckBox && this.helpCheckBox.checked) {
                    const helpPanel = document.getElementById('help-panel');
                    helpPanel.style.visibility = 'visible';
                }
            }

            // Deselect the previously selected object, if any
            if (this.selectedObject && this.selectedObject !== pickedObject) {
                if (this.selectedObject.material) {
                    this.selectedObject.material.color.set(0xffffff); // Reset to default color
                }
            }

            // Select the new object
            this.selectedObject = pickedObject;
            if (pickedObject.material) {
                pickedObject.material.color.set(0xff0000); // Highlight in red
            }

            // Get the world position of the picked object
            const pickedObjectPosition = new THREE.Vector3();
            pickedObject.getWorldPosition(pickedObjectPosition);
            //Get the ceter of the picked object
            const boundingBox = new THREE.Box3().setFromObject(pickedObject);
            const center = boundingBox.getCenter(new THREE.Vector3());

            // Test
            //console.log('Picked object position:', pickedObjectPosition);
            //console.log('Center object position:', center);

            // Define a new camera position based on the picked object's position
            const offset = new THREE.Vector3(0, 2, 0);
            const newCameraPosition = center.clone().add(offset);

            const spotlightHeight = 1.7; // Adjust the height of the spotlight
            const startPosition = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
            const targetPosition = { x: newCameraPosition.x, y: newCameraPosition.y, z: newCameraPosition.z };

            new TWEEN.Tween(startPosition)
                .to(targetPosition, 3000)
                .onUpdate(() => {
                    camera.position.set(startPosition.x, startPosition.y, startPosition.z);
                    camera.lookAt(center);
                })
                .start();

            /*  CAMERA WITHOUT TWEEN
            // Set the camera's position
            camera.position.copy(newCameraPosition);

            // Make the camera look at the picked object
            camera.lookAt(center);
            */

            // Update the spotlight position above the picked object
            
            /* SPOTLIGHT WITHOUT TWEEN
            this.spotLight.position.set(    
                center.x,
                center.y + spotlightHeight,
                center.z
            );*/

            const spotlightStart = { x: this.spotLight.position.x, y: this.spotLight.position.y, z: this.spotLight.position.z };
            const spotlightTarget = { x: center.x, y: center.y + spotlightHeight, z: center.z };

            new TWEEN.Tween(spotlightStart)
                .to(spotlightTarget, 2000)
                .onUpdate(() => {
                    this.spotLight.position.set(spotlightStart.x, spotlightStart.y, spotlightStart.z);
                    this.spotLight.target.position.copy(center);
                })
                .start();

            // Ensure the spotlight points at the picked object
            /*this.spotLight.target.position.copy(center);
            this.spotLight.target.updateMatrixWorld();*/

            // Update the helper to reflect the spotlight's changes
            //this.spotLightHelper.update();

            // Debugging: Log the new spotlight and helper positions
            //console.log("Spotlight position updated to:", this.spotLight.position);
            //console.log("Spotlight target updated to:", this.spotLight.target.position);

            // Update orbit controls to focus on the new target (picked object's position)
            controls.target.copy(center);
            controls.update();

            function animate() {
                TWEEN.update();
                requestAnimationFrame(animate);
            }
            animate();
        }
    }



    buildHelpPanel() {
        const table = document.getElementById("help-table");
        let i = 0;
        for (const key in this.player.keyCodes) {
            while (table.rows[i].cells.length < 2) {
                i++;
            };
            table.rows[i++].cells[0].innerHTML = this.player.keyCodes[key];
        }
    }

    setUserInterfaceVisibility(visible) {
        this.userInterfaceCheckBox.checked = visible;
        this.subwindowsPanel.style.visibility = visible ? "visible" : "hidden";
        this.userInterface.setVisibility(visible);
    }

    setHelpVisibility(visible) { // Hidden: false; visible: true
        this.helpCheckBox.checked = visible;
        this.helpPanel.style.visibility = visible ? "visible" : "hidden";
    }

    setStatisticsVisibility(visible) { // Hidden: false; visible: true
        this.statisticsCheckBox.checked = visible;
        this.statistics.dom.style.visibility = visible ? "visible" : "hidden";
    }

    windowResize() {
        //this.fixedViewCamera.updateWindowSize(window.innerWidth, window.innerHeight);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    keyChange(event, state) {
        // Allow digit and arrow keys to be used when entering numbers
        if (["horizontal", "vertical", "distance", "zoom"].indexOf(event.target.id) < 0) {
            event.target.blur();
        }
        if (document.activeElement == document.body) {
            // Prevent the "Space" and "Arrow" keys from scrolling the document's content
            if (event.code == "Space" || event.code == "ArrowLeft" || event.code == "ArrowRight" || event.code == "ArrowDown" || event.code == "ArrowUp") {
                event.preventDefault();
            }
            if (event.code == this.player.keyCodes.fixedView && state) { // Select fixed view
                //this.setActiveViewCamera(this.fixedViewCamera);
            }
            if (event.code == this.player.keyCodes.userInterface && state) { // Display / hide user interface
                this.setUserInterfaceVisibility(!this.userInterfaceCheckBox.checked);
            }
            if (event.code == this.player.keyCodes.help && state) { // Display / hide help
                this.setHelpVisibility(!this.helpCheckBox.checked);
            }
            if (event.code == this.player.keyCodes.statistics && state) { // Display / hide statistics
                this.setStatisticsVisibility(!this.statisticsCheckBox.checked);
            }

            if (event.code === 'KeyI' && state) {
                if (this.selectedTable) {
                    this.toggleTableInfo();
                    event.preventDefault();
                }
            }
        }
    }

    contextMenu(event) {
        // Prevent the context menu from appearing when the secondary mouse button is clicked
        event.preventDefault();
    }

    elementChange(event) {
        switch (event.target.id) {
            case "user-interface":
                this.setUserInterfaceVisibility(event.target.checked);
                break;
            case "help":
                this.setHelpVisibility(event.target.checked);
                break;
            case "statistics":
                this.setStatisticsVisibility(event.target.checked);
                break;
        }
    }

    update() {
        try {
            if (!this.gameRunning) {
                if (this.layout.loaded && this.player.loaded) { // If all resources have been loaded
                    // Add the layout and the lights to the scene
                    this.scene3D.add(this.layout.object);
                    this.scene3D.add(this.lights.object);
                    this.player.object.visible = false;

                    // Create the user interface
                    this.userInterface = new UserInterface(this.scene3D, this.renderer, this.lights);

                    // Start the game
                    this.gameRunning = true;
                }
            }
            else {
                // Update statistics
                this.statistics.update();

                // Render primary viewport(s)
                this.renderer.clear();


                this.player.object.visible = false;
                this.renderer.render(this.scene3D, camera);
                this.renderer.clearDepth();

                controls.update();

            }
        } catch (error) {
            alert(error.message);
        }
    }

    toggleTableInfo() {
        if (this.selectedTable && this.tableInfoOverlay) {
            const currentDisplay = this.tableInfoOverlay.style.display;
            this.tableInfoOverlay.style.display = currentDisplay === 'none' || currentDisplay === '' ? 'block' : 'none';
            
            const helpPanel = document.getElementById('help-panel');
            if (helpPanel) {
                helpPanel.style.visibility = 'hidden';
            }
        } else {
            if (this.helpCheckBox && this.helpCheckBox.checked) {
                const helpPanel = document.getElementById('help-panel');
                helpPanel.style.visibility = 'visible';
            }
        }
    }
}