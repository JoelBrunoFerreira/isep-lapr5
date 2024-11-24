import * as THREE from "three";
import Floor from "./floor.js";
import Wall from "./wall.js";
import DoorWall from "./door_wall.js"

export class RoomBuilder {
    constructor(parameters) {
        for (const [key, value] of Object.entries(parameters)) {
            this[key] = value;
        }
        this.wall = new Wall({ textureUrl: this.description.hospitalWallTextureUrl, textureUrl2: this.description.surgeryWallTextureUrl });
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

        // Add the west wall
        let roomWallWest = this.wall.object.clone();
        roomWallWest.position.set(-1, y, 0);
        roomWallWest.rotateY((Math.PI / 2) * 3);
        room.add(roomWallWest);

        // Add the east wall
        let roomWallEast = this.wall.object.clone();
        roomWallEast.position.set(1, y, 0);
        roomWallEast.rotateY(Math.PI / 2);
        room.add(roomWallEast);

        // Add the south wall
        let roomWallSouth = this.wall.object.clone();
        roomWallSouth.position.set(0, y, -1);
        roomWallSouth.rotateY(Math.PI);
        room.add(roomWallSouth);

        // Add 3D objects to the room (medical equipment, furniture, etc.)
        this.add3DObjectsToRoom(room, this.active);

        return room; // Return the room as an object to be added to the scene
    }

    add3DObjectsToRoom(room, active) {
        // Model definitions with path, scale, position, and rotation
        const models = [
            // Patient and Doctor models (only if 'active' is true)
            ...(active ? [
                { path: './models/gltf/patient/scene.gltf', scale: 0.005, position: { x: 0, y: 0.30, z: -0.45 }, rotation: 0, name: 'Patient' },
                { path: './models/gltf/doctor/scene.gltf', scale: 0.004, position: { x: 0.2, y: 0, z: -0.35 }, rotation: Math.PI + Math.PI / 4, name: 'Doctor' }
            ] : []),

            // Common models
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
                room.add(object);
            }, undefined, (error) => {
                console.error(`Error loading model ${model.name}:`, error);
            });
        });
    }
}

