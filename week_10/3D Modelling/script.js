import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene(); //Creates location for objects to be rendered
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000); //Sets position of camera in relation to scene
const renderer = new THREE.WebGLRenderer(); //Creates renderer, the main object for displaying the 3D Model
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// //Ambient Lighting
const ambLight = new THREE.AmbientLight(0xFFFFFF, 1);
scene.add(ambLight);

//Hemisphere Lighting
const hemLight = new THREE.HemisphereLight(0xFF00A2, 0x0020C2, 3);

scene.add(hemLight);

const floorGeometry = new THREE.CylinderGeometry(3, 4, 0.5, 32);
const sphereBody = new THREE.SphereGeometry();
const coneBody = new THREE.ConeGeometry(1.25, 2, 32);

const floorMaterial = new THREE.MeshPhongMaterial({
    color: 0x999999,
    side: THREE.DoubleSide,
    flatShading: true,
});
const bodyWhite = new THREE.MeshPhongMaterial({
    color: 0xFFFFFF,
    flatShading: true,
});
const bodyBlonde = new THREE.MeshPhongMaterial({
    color: 0xAE906A,
    flatShading: true,
});
const bodyBrown= new THREE.MeshPhongMaterial({
    color: 0x56281F,
    flatShading: true,
});
const bodyBlack = new THREE.MeshPhongMaterial({
    color: 0x000000,
    flatShading: true,
});

const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.position.y = -2.5;
scene.add(floor);

const cat = new THREE.Group();

//Main Body
const head = new THREE.Mesh(sphereBody, bodyWhite);

const body = new THREE.Mesh(sphereBody, bodyWhite);
body.scale.set(0.8, 0.8, 0.8);
body.position.set(0, -1.5, 0);

//Face
const leftEye = new THREE.Mesh(sphereBody, bodyBlack);
leftEye.scale.set(0.2, 0.2, 0.2);
leftEye.position.set(-0.5, 0, 0.75);

const rightEye = new THREE.Mesh(sphereBody, bodyBlack);
rightEye.scale.set(0.2, 0.2, 0.2);
rightEye.position.set(0.5, 0, 0.75);

const leftMouth = new THREE.Mesh(sphereBody, bodyBlonde);
leftMouth.scale.set(0.25, 0.25, 0.25);
leftMouth.position.set(-0.1, -0.3, 0.75);

const rightMouth = new THREE.Mesh(sphereBody, bodyBlonde);
rightMouth.scale.set(0.25, 0.25, 0.25);
rightMouth.position.set(0.1, -0.3, 0.75);

//Ears
const leftEar = new THREE.Mesh(coneBody, bodyBlonde);
leftEar.scale.set(0.5, 0.5, 0.5);
leftEar.position.set(-0.8, 0.8, 0);
leftEar.rotation.set(0, 0, THREE.MathUtils.degToRad(45));

const rightEar = new THREE.Mesh(coneBody, bodyBrown);
rightEar.scale.set(0.5, 0.5, 0.5);
rightEar.rotation.set(0, 0, THREE.MathUtils.degToRad(-45));
rightEar.position.set(0.8, 0.8, 0);

//Limbs
const frontLeftPaw = new THREE.Mesh(sphereBody, bodyBrown);
frontLeftPaw.scale.set(0.3, 0.5, 0.3);
frontLeftPaw.rotation.set(THREE.MathUtils.degToRad(-45), 0, 0);
frontLeftPaw.position.set(-0.3, -1.9, 0.3);

const frontRightPaw = new THREE.Mesh(sphereBody, bodyBlonde);
frontRightPaw.scale.set(0.3, 0.5, 0.3);
frontRightPaw.rotation.set(THREE.MathUtils.degToRad(-45), 0, 0);
frontRightPaw.position.set(0.3, -1.9, 0.3);

const backLeftPaw = new THREE.Mesh(sphereBody, bodyWhite);
backLeftPaw.scale.set(0.3, 0.5, 0.3);
backLeftPaw.rotation.set(THREE.MathUtils.degToRad(45), 0, 0);
backLeftPaw.position.set(-0.3, -1.9, -0.3);

const backRightPaw = new THREE.Mesh(sphereBody, bodyWhite);
backRightPaw.scale.set(0.3, 0.5, 0.3);
backRightPaw.rotation.set(THREE.MathUtils.degToRad(45), 0, 0);
backRightPaw.position.set(0.3, -1.9, -0.3);

const tail = new THREE.Mesh(sphereBody, bodyBrown);
tail.scale.set(0.25, 0.25, 0.25);
tail.position.set(0, -1.75, -0.7);

cat.add(head, body, leftEye, rightEye, leftMouth, rightMouth, leftEar, rightEar, frontLeftPaw, frontRightPaw, backLeftPaw, backRightPaw, tail);
scene.add(cat);

camera.position.z = 10;

const controls = new OrbitControls(camera, renderer.domElement);
            
function animate() {
    requestAnimationFrame(animate);
    cat.rotation.y += 0.005;
    controls.update();
    renderer.render(scene, camera);
}

animate();