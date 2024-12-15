import * as THREE from "three";
import Floor from "./floor.js";
import Wall from "./wall.js";
import DoorWall from "./door_wall.js"
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomBuilder } from './room_builder.js';

/*
 * parameters = {
 *  url: String,
 *  credits: String,
 *  scale: Vector3
 * }
 */

export default class Floor_layout {
    constructor(parameters) {
        // Store parameters
        for (const [key, value] of Object.entries(parameters)) {
            this[key] = value;
        }
        this.rooms = [];
        this.loaded = false;
        this.scale = new THREE.Vector3(1, 1, 1); // Default scale, you can change it if required

        // The cache must be enabled; additional information available at https://threejs.org/docs/api/en/loaders/FileLoader.html
        THREE.Cache.enabled = true;

        // Create a resource file loader
        const loader = new THREE.FileLoader();

        // Set the response type: the resource file will be parsed with JSON.parse()
        loader.setResponseType("json");

        // Load a maze description resource file
        loader.load(
            // Resource URL
            this.url,

            // onLoad callback
            description => this.onLoad(description),

            // onProgress callback
            xhr => this.onProgress(this.url, xhr),

            // onError callback
            error => this.onError(this.url, error)
        );
    }


    onLoad(description) {
        // Store the maze's map and size
        this.map = description.map;
        this.size = description.size;
        this.description = description;

        // Create a group of objects
        this.object = new THREE.Group();

        //Add main floor
        this.floor = new Floor({ textureUrl: description.hospitalFloorTextureUrl, textureRoughnessUrl: description.hospitalFloorRoughTextureUrl, size: description.size });
        this.object.add(this.floor.object);
        // Add grid helper
        //this.grid = new THREE.GridHelper(description.size.width, description.size.height);
        //this.object.add(this.grid);

        //Loader for 3D objects:
        const gltfLoader = new GLTFLoader();

        // Create the outer walls and doors:
        this.outerWall = new Wall({ textureUrl: description.outerWallTextureUrl, textureUrl2: description.hospitalWallTextureUrl });
        this.outerDoorWall = new Wall({ textureUrl: description.hospitalDoorTextureUrl, textureUrl2: description.outerWallTextureUrl });
        // Collect promises for all async operations
        const loadingPromises = [];

        const buildWall = (mapValue, i, j) => {
            const wallData = {
                11: { rotation: Math.PI, offsetX: 0, offsetZ: -0.001 },
                12: { rotation: 0, offsetX: 0.001, offsetZ: 0.001 },
                13: { rotation: Math.PI * 1.5, offsetX: -0.001, offsetZ: 1 },
                14: { rotation: Math.PI / 2, offsetX: 0.001, offsetZ: 1 },
            };

            if (wallData[mapValue]) {
                const { rotation, offsetX, offsetZ } = wallData[mapValue];
                let wallObject = this.outerWall.object.clone();
                wallObject.rotateY(rotation);
                wallObject.position.set(
                    i - this.size.width / 2 + offsetX,
                    0.5,
                    j - this.size.width / 2 + offsetZ
                );
                this.object.add(wallObject);
            }
        };

        const buildRoom = (mapValue, i, j) => {
            let rotation = 0;
            let active = false;
            switch (mapValue) {
                case 1: case 5: rotation = 0; active = (mapValue === 5); break; // SOUTH
                case 2: case 6: rotation = Math.PI; active = (mapValue === 6); break; // NORTH
                case 3: case 7: rotation = Math.PI * 1.5; active = (mapValue === 7); break; // WEST
                case 4: case 8: rotation = Math.PI / 2; active = (mapValue === 8); break; // EAST
                default: return;
            }
            // Create RoomBuilder instance
            const room = new RoomBuilder({ description: this.description, active: active, gltfLoader: gltfLoader });
            room.rotation.y = rotation;
            room.position.set(i - this.size.width / 2, 0, j - this.size.height / 2);
            this.object.add(room);
            this.rooms.push(room.table);
            
            console.log(room);
            //console.log("TEST:", room.table);
        };

        const loadModel = (path, scale, i, j) => {
            gltfLoader.load(path, (gltfScene) => {
                gltfScene.scene.scale.set(scale, scale, scale);
                gltfScene.scene.position.set(
                    i - this.size.width / 2.0 + 0.25,
                    0.02,
                    j - this.size.height / 2.0
                );
                gltfScene.scene.rotateY(Math.PI);
                this.object.add(gltfScene.scene);
            });
        };

        for (let i = 0; i <= this.size.width; i++) {
            for (let j = 0; j <= this.size.height; j++) {
                let mapValue = this.map[j][i];
                // Build outer walls
                buildWall(mapValue, i, j);

                // Build rooms
                buildRoom(mapValue, i, j);

                // Load specific models
                if (mapValue === 9) {
                    loadModel("./models/gltf/chairwheel/scene.gltf", 0.05, i, j);
                } else if (mapValue === 10) {
                    loadModel("./models/gltf/waiting_room_chairs/scene.gltf", 0.001, i, j);
                } else if (mapValue === 15) {
                    let door = this.outerDoorWall.object.clone();
                    door.position.set(
                        i - this.size.width / 2.0,
                        0.5,
                        j - this.size.height / 2.0
                    );
                    this.object.add(door);
                } else if (mapValue === 16) {
                    let door = this.outerDoorWall.object.clone();
                    door.position.set(
                        i - this.size.width / 2.0,
                        0.5,
                        j - this.size.height / 2.0
                    );
                    door.rotateY(Math.PI);
                    this.object.add(door);
                }
                /*const doorWall = new DoorWall({
                    texture1: this.description.hospitalWallTextureUrl,
                    texture2: this.description.surgeryWallTextureUrl,
                    texture3: this.description.upperWallOut,
                    texture4: this.description.upperWallIn
                });
                doorWall.object.position.set(
                    i - this.size.width / 2.0,
                    0,
                    j - this.size.height / 2.0
                );
                this.object.add(doorWall.object);*/

            }
        }

        // Scale the room
        this.object.scale.set(this.scale.x, this.scale.y, this.scale.z);
        this.loaded = true;
    }

    onProgress(url, xhr) {
        //console.log("Resource '" + url + "' " + (100.0 * xhr.loaded / xhr.total).toFixed(0) + "% loaded.");
    }

    onError(url, error) {
        console.error("Error loading resource " + url + " (" + error + ").");
    }
}
