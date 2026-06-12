// --- Marker Pose Smoothing and State Helpers ---
// Stores the last known good pose (position, rotation, scale) of the marker
let lastKnownMarkerPose = null;
// Stores a buffer of recent poses for smoothing
let poseBuffer = [];
const POSE_BUFFER_SIZE = 5; // Number of frames to average for smoothing
const POSE_THRESHOLD = 0.02; // Minimum movement (in meters/radians) to update pose

/**
 * Smooths the marker pose using a moving average buffer.
 * @param {Object} newPose - { position: THREE.Vector3, rotation: THREE.Euler, scale: THREE.Vector3 }
 * @returns {Object} Smoothed pose object
 */
export function smoothMarkerPose(newPose) {
    // Add new pose to buffer
    poseBuffer.push({
        position: newPose.position.clone(),
        rotation: new THREE.Euler(newPose.rotation.x, newPose.rotation.y, newPose.rotation.z),
        scale: newPose.scale.clone()
    });
    if (poseBuffer.length > POSE_BUFFER_SIZE) poseBuffer.shift();
    // Average position, rotation, scale
    let avgPos = new THREE.Vector3();
    let avgRot = new THREE.Euler();
    let avgScale = new THREE.Vector3();
    poseBuffer.forEach(pose => {
        avgPos.add(pose.position);
        avgRot.x += pose.rotation.x;
        avgRot.y += pose.rotation.y;
        avgRot.z += pose.rotation.z;
        avgScale.add(pose.scale);
    });
    let n = poseBuffer.length;
    avgPos.multiplyScalar(1/n);
    avgRot.x /= n; avgRot.y /= n; avgRot.z /= n;
    avgScale.multiplyScalar(1/n);
    return {
        position: avgPos,
        rotation: avgRot,
        scale: avgScale
    };
}

/**
 * Checks if the new pose is significantly different from the last pose (thresholding).
 * @param {Object} newPose - { position, rotation, scale }
 * @param {Object} lastPose - { position, rotation, scale }
 * @returns {boolean} True if difference exceeds threshold
 */
export function isPoseSignificantlyDifferent(newPose, lastPose) {
    if (!lastPose) return true;
    let posDiff = newPose.position.distanceTo(lastPose.position);
    let rotDiff = Math.abs(newPose.rotation.x - lastPose.rotation.x) +
                 Math.abs(newPose.rotation.y - lastPose.rotation.y) +
                 Math.abs(newPose.rotation.z - lastPose.rotation.z);
    let scaleDiff = newPose.scale.distanceTo(lastPose.scale);
    return (posDiff > POSE_THRESHOLD || rotDiff > POSE_THRESHOLD || scaleDiff > POSE_THRESHOLD);
}

/**
 * Updates the last known marker pose. Call this when marker is visible and pose is valid.
 * @param {Object} pose - { position, rotation, scale }
 */
export function updateLastKnownMarkerPose(pose) {
    lastKnownMarkerPose = {
        position: pose.position.clone(),
        rotation: new THREE.Euler(pose.rotation.x, pose.rotation.y, pose.rotation.z),
        scale: pose.scale.clone()
    };
}

/**
 * Gets the last known marker pose. Use this when marker is lost.
 * @returns {Object|null} Last known pose or null
 */
export function getLastKnownMarkerPose() {
    return lastKnownMarkerPose;
}

/**
 * Resets the pose buffer and last known pose (e.g., on scene change).
 */
export function resetMarkerPoseState() {
    poseBuffer = [];
    lastKnownMarkerPose = null;
}
import { OrbitControls } from '/js/OrbitControls.js';
import * as THREE from 'three';

let scene1, camera, renderer, controls;

let axesHelper, markerLocationHelper;
let ambientLight;

let paperGeometry, paperMaterial, paperPlane;
let markerGeometry, markerMaterial, markerPlane;

const loader = new THREE.TextureLoader();

let sceneMolecules = [];

export function initScene(pngFile, markerData, threeArea, window){

    scene1 = new THREE.Scene();
    camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 4000 );
    
    scene1.add( camera );

    let spotLight = new THREE.SpotLight(0xffffff);
    spotLight.position.set(100, 1000, 100);

    spotLight.castShadow = true;

    spotLight.shadow.mapSize.width = 1024;
    spotLight.shadow.mapSize.height = 1024;

    spotLight.shadow.camera.near = 500;
    spotLight.shadow.camera.far = 4000;
    spotLight.shadow.camera.fov = 30;

    scene1.add(spotLight);

    renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setClearColor( 0x000000, 0 );
    renderer.setSize( window.innerWidth, window.innerHeight );
    threeArea.appendChild( renderer.domElement );

    window.addEventListener('resize', () => { onResize(window) }, false);    

    ambientLight = new THREE.AmbientLight( 0xffffff );
    scene1.add( ambientLight );

    // Load an image file into a custom material
    paperMaterial = new THREE.MeshLambertMaterial({
        map: loader.load(`/images/${pngFile}`)
    });
    paperMaterial.side = THREE.DoubleSide;
    var pageTint = new THREE.Color( 0xCACFD2);
    paperMaterial.color = pageTint;

    let paperDimensions = new THREE.Vector2( 8.5, 11 );
    paperGeometry = new THREE.PlaneGeometry( paperDimensions.y, paperDimensions.x );
    paperPlane = new THREE.Mesh( paperGeometry, paperMaterial );
    scene1.add( paperPlane );
    paperPlane.position.z = 0;
    paperPlane.position.x = paperDimensions.y/2;
    paperPlane.position.y = paperDimensions.x/2;

    markerMaterial = new THREE.MeshLambertMaterial({
        map: loader.load('/kanji_marker.png')
    });

    let markerDimensions = new THREE.Vector2( 1, 1 );
    markerGeometry = new THREE.PlaneGeometry( markerDimensions.x, markerDimensions.y );
    markerPlane = new THREE.Mesh( markerGeometry, markerMaterial );
    markerPlane.position.z = 0.1;
    scene1.add( markerPlane );

    markerLocationHelper = new THREE.AxesHelper( 10 );
    scene1.add( markerLocationHelper );

    axesHelper = new THREE.AxesHelper( 50 );
    scene1.add( axesHelper );

    controls = new OrbitControls( camera, renderer.domElement );
    controls.dampingFactor = 10;
    controls.minDistance = 1;
    camera.position.x = 0;
    camera.position.y = 0;
    camera.position.z = 2;

    markerLocationHelper.position.x = markerData.position.x;
    markerPlane.position.x = markerData.position.x;

    markerLocationHelper.position.y = markerData.position.y;
    markerPlane.position.y = markerData.position.y;

    animate();
}

function animate() {
    requestAnimationFrame( animate );
    renderer.render( scene1, camera );
    controls.update();
}


function onResize(window) {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

export function addModelToScene(modelInfo, model, cjson) {
    const newMolData = {
        Title: modelInfo.name,
        molecule: model,
        cjson: cjson,
        position: {
            x: model.position.x,
            y: model.position.y,
            z: model.position.z
        },
        rotation: {
            x: model.rotation.x,
            y: model.rotation.y,
            z: model.rotation.z
        },
        scale: {
            x: model.scale.x,
            y: model.scale.y,
            z: model.scale.z
        },
        modelInfo: modelInfo,
    };

    sceneMolecules.push(newMolData);
    scene1.add(model);
}

export function onMarkerXChange(event) {
    const newMarkerX = event.target.value;
    markerLocationHelper.position.x = newMarkerX;
    markerPlane.position.x = newMarkerX;
}

export function onMarkerYChange(event) {
    const newMarkerY = event.target.value;
    markerLocationHelper.position.y = newMarkerY;
    markerPlane.position.y = newMarkerY;
}

export function updateSceneImg(fileSrc) {
    paperMaterial.map = loader.load(fileSrc);
    paperMaterial.needsUpdate = true;
}

export function exportSceneData() {
    const { position, rotation: { x, y, z }, scale } = markerPlane;
    const markerData = { position, rotation: { x, y, z }, scale };

    const exportedMols = sceneMolecules.map(mol => ({
        // filter out mol.molecule because it bloats scene.json files
        Title: mol.Title,
        cjson: mol.cjson,
        modelInfo: mol.modelInfo,
        initialPosition: mol.initialPosition,
        position: {
            x: mol.molecule.position.x,
            y: mol.molecule.position.y,
            z: mol.molecule.position.z
        },
        rotation: {
            x: mol.molecule.rotation.x,
            y: mol.molecule.rotation.y,
            z: mol.molecule.rotation.z
        },
        scale: {
            x: mol.molecule.scale.x,
            y: mol.molecule.scale.y,
            z: mol.molecule.scale.z
        }
    }));

    return { markerData, molecules: exportedMols };
}

/**
 * In the scene viewer, molecules are rendered relative to the marker, unlike 
 * the scene editor where everything is relative some origin (0, 0, 0). As a 
 * result, molecules need to be adjusted using this function.
 * 
 * The consequences of this are:
 * - The Y and Z axes need to be swapped (Y = Z, Z = -Y)
 * - Molecules need to be rotated (they are facing the floor instead of 
 *   facing us)
 * - Molecules' positions need to be relative to the marker, not the origin
 * 
 * @returns void. The passed molecule is changed in place
 */
export function adjustMolToMarker(wrapper, mol, marker) {
        // Debug: Log initial values
        console.log('--- adjustMolToMarker called ---');
        console.log('Initial wrapper position:', wrapper.position);
        console.log('Initial wrapper rotation:', wrapper.rotation);
        console.log('Initial mol position:', mol.position);
        console.log('Initial mol rotation:', mol.rotation);
        console.log('Marker:', marker);
        // If the wrapper has a modelPosition property, log it
        if (wrapper.modelPosition) {
            console.log('modelPosition from wrapper.modelPosition:', wrapper.modelPosition);
        }
        // If the wrapper has a userData.modelPosition, log it
        if (wrapper.userData && wrapper.userData.modelPosition) {
            console.log('modelPosition from wrapper.userData.modelPosition:', wrapper.userData.modelPosition);
        }


        // Reset molecule transform
        mol.position.set(0, 0, 0);
        mol.rotation.set(0, 0, 0);

        // If the wrapper is a THREE.Group, ensure matrix updates
        if (wrapper.updateMatrixWorld) wrapper.updateMatrixWorld();


        // Try to get the intended model position from userData or a property
        let modelPosition = wrapper.modelPosition || (wrapper.userData && wrapper.userData.modelPosition) || wrapper.position || {x:0, y:0, z:0};
        // Log the modelPosition used
        console.log('modelPosition used for placement:', modelPosition);


        // Always parse x/y/z as floats in case they are strings
        let modelX = !isNaN(modelPosition.x) ? parseFloat(modelPosition.x) : 0;
        let modelY = !isNaN(modelPosition.y) ? parseFloat(modelPosition.y) : 0;
        let modelZ = !isNaN(modelPosition.z) ? parseFloat(modelPosition.z) : 0.5;

        // Optionally apply a scale factor if needed
        const SCALE = marker.scaleFactor || 1;

        // Swap y and z for top-down marker view
        // scene data y becomes Three.js z (height), scene data z becomes Three.js y (forward/back)
        wrapper.position.set(
            modelX * SCALE,
            modelZ * SCALE, // NEGATE: scene data z becomes negative three.js y for correct stacking
            -modelY * SCALE   // scene data y becomes three.js z
        );
        console.log('After setting wrapper.position (with swapped and negated y):', wrapper.position);

        // Rotate so model faces camera
        wrapper.rotation.x = Math.PI / 2;

        // Debug: Log after transform
        console.log('After transform wrapper position:', wrapper.position);
        console.log('After transform wrapper rotation:', wrapper.rotation);
        if (wrapper.updateMatrixWorld) wrapper.updateMatrixWorld();
        if (mol.updateMatrixWorld) mol.updateMatrixWorld();
        // If the model is not visible, log a warning
        if (wrapper.visible === false || mol.visible === false) {
                console.warn('Model or wrapper is not visible after adjustMolToMarker');
        }

    // Debug: Log after transform
    console.log('After transform wrapper position:', wrapper.position);
    console.log('After transform wrapper rotation:', wrapper.rotation);
    if (wrapper.updateMatrixWorld) wrapper.updateMatrixWorld();
    if (mol.updateMatrixWorld) mol.updateMatrixWorld();
    // If the model is not visible, log a warning
    if (wrapper.visible === false || mol.visible === false) {
        console.warn('Model or wrapper is not visible after adjustMolToMarker');
    }
}