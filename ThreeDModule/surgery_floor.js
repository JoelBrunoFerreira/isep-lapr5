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
import Stats from "three/addons/libs/stats.module.js";
import { generalData, layoutData, playerData, lightsData } from "./default_data.js";
import { merger } from "./merger.js";
import Floor_layout from "./floor_layout.js";
import Player from "./player.js";
import Lights from "./lights.js";
import UserInterface from "./user_interface.js";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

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




            // Create a 3D scene
            this.scene3D = new THREE.Scene();

            // skybox        
            let cube = new THREE.BoxGeometry(512, 512, 512);
            let materials = [];
            let texture_ft = new THREE.TextureLoader().load('./textures/skybox/divine_ft.jpg');
            let texture_bk = new THREE.TextureLoader().load('./textures/skybox/divine_bk.jpg');
            let texture_up = new THREE.TextureLoader().load('./textures/skybox/divine_up.jpg');
            let texture_dn = new THREE.TextureLoader().load('./textures/skybox/divine_dn.jpg');
            let texture_rt = new THREE.TextureLoader().load('./textures/skybox/divine_rt.jpg');
            let texture_lf = new THREE.TextureLoader().load('./textures/skybox/divine_lf.jpg');

            materials.push(new THREE.MeshBasicMaterial({ map: texture_ft }));
            materials.push(new THREE.MeshBasicMaterial({ map: texture_bk }));
            materials.push(new THREE.MeshBasicMaterial({ map: texture_up }));
            materials.push(new THREE.MeshBasicMaterial({ map: texture_dn }));
            materials.push(new THREE.MeshBasicMaterial({ map: texture_rt }));
            materials.push(new THREE.MeshBasicMaterial({ map: texture_lf }));

            for (let i = 0; i < 6; i++) {
                materials[i].side = THREE.BackSide;
            }
            let skybox = new THREE.Mesh(cube, materials);
            this.scene3D.add(skybox);

            // Create the layout
            this.layout = new Floor_layout(this.layoutParameters);

            // Create the player
            this.player = new Player(this.playerParameters);

            // Create the lights
            this.lights = new Lights(this.lightsParameters);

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

            try {

                camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
                camera.position.set(0, 5, 5);

                controls = new OrbitControls(camera, this.renderer.domElement);
                //controls.listenToKeyEvents( window ); // optional
                //controls.addEventListener( 'change', this.renderer.render ); // call this only in static scenes (i.e., if there is no animation loop)

                controls.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
                controls.dampingFactor = 0.05;

                controls.screenSpacePanning = false;

                controls.maxPolarAngle = Math.PI / 2;

                controls.mouseButtons.LEFT = THREE.MOUSE.PAN;
                controls.mouseButtons.MIDDLE = THREE.MOUSE.DOLLY;
                controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;

                controls.minDistance = 1.5;
                controls.maxDistance = 30;

            } catch (error) {
                alert(error.message);
            }


            // Set the mouse move action (none)
            this.dragMiniMap = false;
            this.changeCameraDistance = false;
            this.changeCameraPosition = false;
            this.changeCameraOrientation = false;

            // Set the game state
            this.gameRunning = false;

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

            // Register the event handler to be called on mouse down
            //this.renderer.domElement.addEventListener("mousedown", event => this.mouseDown(event));

            // Register the event handler to be called on mouse move
            //this.renderer.domElement.addEventListener("mousemove", event => this.mouseMove(event));

            // Register the event handler to be called on mouse up
            //this.renderer.domElement.addEventListener("mouseup", event => this.mouseUp(event));

            // Register the event handler to be called on mouse wheel
            //this.renderer.domElement.addEventListener("wheel", event => this.mouseWheel(event));

            // Register the event handler to be called on context menu
            this.renderer.domElement.addEventListener("contextmenu", event => this.contextMenu(event));

            // Register the event handler to be called on select, input number, or input checkbox change
            this.userInterfaceCheckBox.addEventListener("change", event => this.elementChange(event));
            this.helpCheckBox.addEventListener("change", event => this.elementChange(event));
            this.statisticsCheckBox.addEventListener("change", event => this.elementChange(event));

            this.activeElement = document.activeElement;
        } catch (error) {
            alert(error.message);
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
            /*if (event.code == this.player.keyCodes.left) {
                this.player.keyStates.left = state;
            }
            else if (event.code == this.player.keyCodes.right) {
                this.player.keyStates.right = state;
            }
            if (event.code == this.player.keyCodes.backward) {
                this.player.keyStates.backward = state;
            }
            else if (event.code == this.player.keyCodes.forward) {
                this.player.keyStates.forward = state;
            }*/
        }
    }

    // mouseDown(event) {
    //     if (event.buttons == 1 || event.buttons == 2) { // Primary or secondary button down
    //         // Store current mouse position in window coordinates (mouse coordinate system: origin in the top-left corner; window coordinate system: origin in the bottom-left corner)
    //         this.mousePosition = new THREE.Vector2(event.clientX, window.innerHeight - event.clientY - 1);
    //         // Select the camera whose view is being pointed
    //         //const cameraView = this.getPointedViewport(this.mousePosition);
    //         //if (cameraView != "none") {
    //             this.view.options.selectedIndex = 0;
    //             //this.setActiveViewCamera(this.fixedViewCamera);
    //             if (event.buttons == 1) { // Primary button down
    //                 this.changeCameraDistance = true;
    //             }
    //             else { // Secondary button down
    //                 this.changeCameraOrientation = true;
    //             }
    //         //}
    //     }
    // }

    // mouseMove(event) {
    //     if (event.buttons == 1 || event.buttons == 2) { // Primary or secondary button down
    //         if (this.changeCameraDistance || this.changeCameraOrientation || this.dragMiniMap || this.changeCameraPosition) { // Mouse action in progress
    //             // Compute mouse movement and update mouse position
    //             const newMousePosition = new THREE.Vector2(event.clientX, window.innerHeight - event.clientY - 1);
    //             const mouseIncrement = newMousePosition.clone().sub(this.mousePosition);
    //             this.mousePosition = newMousePosition;
    //             if (event.buttons == 1) { // Primary button down
    //                 if (this.changeCameraDistance) {
    //                     this.activeViewCamera.updateDistance(-0.05 * (mouseIncrement.x + mouseIncrement.y));
    //                 }
    //             }
    //             else { // Secondary button down
    //                 if (this.changeCameraOrientation) {
    //                     this.activeViewCamera.updateOrientation(mouseIncrement.multiply(new THREE.Vector2(-0.5, 0.5)));
    //                 }
    //             }
    //         }
    //     }
    // }

    // mouseUp(event) {
    //     // Reset mouse move action
    //     this.dragMiniMap = false;
    //     this.changeCameraDistance = false;
    //     this.changeCameraPosition = false;
    //     this.changeCameraOrientation = false;
    // }

    // mouseWheel(event) {
    //     // Prevent the mouse wheel from scrolling the document's content
    //     event.preventDefault();
    //     // Store current mouse position in window coordinates (mouse coordinate system: origin in the top-left corner; window coordinate system: origin in the bottom-left corner)
    //     this.mousePosition = new THREE.Vector2(event.clientX, window.innerHeight - event.clientY - 1);
    //     // Select the camera whose view is being pointed
    //     /*const cameraView = this.getPointedViewport(this.mousePosition);
    //     if (cameraView != "none" && cameraView != "mini-map") { // One of the remaining cameras selected
    //         const cameraIndex = ["fixed", "first-person", "third-person", "top"].indexOf(cameraView);
    //         this.view.options.selectedIndex = cameraIndex;
    //         //const activeViewCamera = this.fixedViewCamera;
    //         //activeViewCamera.updateZoom(-0.001 * event.deltaY);
    //         //this.setActiveViewCamera(activeViewCamera);
    //     }*/
    // }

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
}