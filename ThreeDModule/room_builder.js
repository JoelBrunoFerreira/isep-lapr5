import * as THREE from "three";
import Floor from "./floor.js";
import Wall from "./wall.js";
import DoorWall from "./door_wall.js";

export class RoomBuilder {
    constructor(parameters) {
        for (const [key, value] of Object.entries(parameters)) {
            this[key] = value;
        }
        this.wall = new Wall({ textureUrl: this.description.hospitalWallTextureUrl, textureUrl2: this.description.surgeryWallTextureUrl });
        this.table = null;
        // Create a container for the room
        let room = new THREE.Group();
        const y = 0.5; // Floor height adjustment (for wall and object positioning)

        // Build the surgery floor
        const size = new THREE.Vector2(2, 2); // Room floor size in x, z directions
        const floor = new Floor({
            textureUrl: this.description.surgeryFloorTextureUrl,
            textureRoughnessUrl: this.description.surgeryFloorRoughTextureUrl,
            size: size
        });
        floor.object.position.set(0, 0.0002, 0);
        room.add(floor.object);

        // Build the room door
        let roomDoor = new DoorWall({
            texture1: this.description.hospitalWallTextureUrl,
            texture2: this.description.surgeryWallTextureUrl,
            texture3: this.description.upperWallOut,
            texture4: this.description.upperWallIn
        });
        roomDoor.object.position.set(0, 0, 1); // Position door relative to room center
        room.add(roomDoor.object);

        // Add walls
        this.addWallsToRoom(room, y);

        /*/ Add 3D objects to the room (medical equipment, furniture, etc.)
        this.add3DObjectsToRoom(room, this.active);*/
        
        // Add 3D objects to the room and wait for all to load
        this.add3DObjectsToRoom(room, this.active).then(() => {
            console.log("All models loaded and added to the room.");
            // Proceed with further steps, like adding the room to the scene
        }).catch(error => {
            console.error("Error loading one or more models:", error);
        });

        return room; // Return the room as an object to be added to the scene

    }

    addWallsToRoom(room, y) {
        // Add walls around the room
        const wallPositions = [
            { x: -1, z: 0, rotation: (Math.PI / 2) * 3 }, // West Wall
            { x: 1, z: 0, rotation: Math.PI / 2 }, // East Wall
            { x: 0, z: -1, rotation: Math.PI }, // South Wall
        ];

        wallPositions.forEach(pos => {
            let roomWall = this.wall.object.clone();
            roomWall.position.set(pos.x, y, pos.z);
            roomWall.rotateY(pos.rotation);
            room.add(roomWall);
        });
    }
    /*add3DObjectsToRoom(room, active) {
        // Model definitions with path, scale, position, and rotation
        const models = [
            ...(active ? [
                { path: './models/gltf/patient/scene.gltf', scale: 0.005, position: { x: 0, y: 0.30, z: -0.45 }, rotation: 0, name: 'Patient' },
                { path: './models/gltf/doctor/scene.gltf', scale: 0.004, position: { x: 0.2, y: 0, z: -0.35 }, rotation: Math.PI + Math.PI / 4, name: 'Doctor' }
            ] : []),
            { path: './models/gltf/medical_table/scene.gltf', scale: 0.010, position: { x: 0, y: 0, z: -0.90 }, rotation: Math.PI, name: 'Medical Table' },
            { path: './models/gltf/heart_monitor/scene.gltf', scale: 0.009, position: { x: -0.5, y: 0.169, z: -0.55 }, rotation: Math.PI + Math.PI / 4, name: 'Heart Monitor' },
            { path: './models/gltf/scrubbing_sink/scene.gltf', scale: 0.3, position: { x: -1, y: 0, z: 0.5 }, rotation: Math.PI / 2, name: 'Scrubbing Sink' },
            { path: './models/gltf/trolley/scene.gltf', scale: 0.4, position: { x: 0.55, y: 0, z: -0.2 }, rotation: Math.PI / 3, name: 'Trolley' }
        ];

        // Load each model
        models.forEach(model => {
            this.gltfLoader.load(model.path, (gltfScene) => {
                const object = gltfScene.scene;
                object.scale.set(model.scale, model.scale, model.scale);
                object.position.set(model.position.x, model.position.y, model.position.z);
                object.rotateY(model.rotation);

                // Store the medical table reference and make it pickable
                if (model.name === 'Medical Table') {
                    this.table = object.uuid;
                    console.log(this);
                    console.log("UUID:", object.uuid);
                }
                room.add(object);

            }, undefined, (error) => {
                console.error(`Error loading model ${model.name}:`, error);
            });
        });
    }*/
    add3DObjectsToRoom(room, active) {
        const models = [
            ...(active ? [
                { path: './models/gltf/patient/scene.gltf', scale: 0.005, position: { x: 0, y: 0.30, z: -0.45 }, rotation: 0, name: 'Patient' },
                { path: './models/gltf/doctor/scene.gltf', scale: 0.004, position: { x: 0.2, y: 0, z: -0.35 }, rotation: Math.PI + Math.PI / 4, name: 'Doctor' }
            ] : []),
            { path: './models/gltf/medical_table/scene.gltf', scale: 0.010, position: { x: 0, y: 0, z: -0.90 }, rotation: Math.PI, name: 'Medical Table' },
            { path: './models/gltf/heart_monitor/scene.gltf', scale: 0.009, position: { x: -0.5, y: 0.169, z: -0.55 }, rotation: Math.PI + Math.PI / 4, name: 'Heart Monitor' },
            { path: './models/gltf/scrubbing_sink/scene.gltf', scale: 0.3, position: { x: -1, y: 0, z: 0.5 }, rotation: Math.PI / 2, name: 'Scrubbing Sink' },
            { path: './models/gltf/trolley/scene.gltf', scale: 0.4, position: { x: 0.55, y: 0, z: -0.2 }, rotation: Math.PI / 3, name: 'Trolley' }
        ];

        // Create an array to hold promises
        const loadPromises = models.map(model => {
            return new Promise((resolve, reject) => {
                this.gltfLoader.load(
                    model.path,
                    (gltfScene) => {
                        const object = gltfScene.scene;
                        object.scale.set(model.scale, model.scale, model.scale);
                        object.position.set(model.position.x, model.position.y, model.position.z);
                        object.rotateY(model.rotation);

                        // Store the medical table reference and make it pickable
                        if (model.name === 'Medical Table') {
                            this.table = object.uuid;
                            //console.log(this);
                            //console.log("UUID:", object.uuid);
                        }
                        room.add(object);
                        resolve(); // Resolve when the model is added to the room
                    },
                    undefined,
                    (error) => {
                        console.error(`Error loading model ${model.name}:`, error);
                        reject(error); // Reject on error
                    }
                );
            });
        });

        // Return a promise that resolves when all models are loaded
        return Promise.all(loadPromises);
    }


}
