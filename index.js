import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. Create the Scene
const scene = new THREE.Scene();

// 2. Setup the Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(10, 10, 10);

// 3. Setup the Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
  antialias: true
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// 4. Create the Hemisphere
const radius = 5;
const widthSegments = 32;
const heightSegments = 32;
const phiStart = 0;
const phiLength = Math.PI * 2;
const thetaStart = 0;
const thetaLength = Math.PI / 2; // Math.PI / 2 creates a hemisphere

const geometry = new THREE.SphereGeometry(
    radius, widthSegments, heightSegments, phiStart, phiLength, thetaStart, thetaLength
);

const material = new THREE.MeshStandardMaterial({
    color: 0xff8fb1, // Soft Pink
    metalness: 0.6,
    roughness: 0.3,
    side: THREE.DoubleSide
});
const hemisphere = new THREE.Mesh(geometry, material);
scene.add(hemisphere);

// Add a wireframe overlay for a technical/scanning effect
const wireframeMaterial = new THREE.MeshBasicMaterial({
    color: 0xffc0cb, // Light Pink
    wireframe: true,
    transparent: true,
    opacity: 0.15
});
const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
hemisphere.add(wireframe);

// 5. Aesthetic Lighting
// Ambient light for soft base colors
const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);

// Pink light from the left
const pinkLight = new THREE.PointLight(0xffb6c1, 1000);
pinkLight.position.set(-10, 10, 10);
scene.add(pinkLight);

// Magenta light from the right
const magentaLight = new THREE.PointLight(0xff00ff, 800);
magentaLight.position.set(10, 10, 10);
scene.add(magentaLight);


const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; 


function animate() {
  requestAnimationFrame(animate);

  hemisphere.rotation.y += 0.005;

  controls.update();
  renderer.render(scene, camera);
}


window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start the animation
animate();
