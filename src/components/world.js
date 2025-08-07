import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';


export function setUpWorld(){
    const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 15;
const renderer = new THREE.WebGLRenderer();
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true;
const ambientLight = new THREE.AmbientLight(0xffffff, 1);
const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.5);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 1, 1);
const clock = new THREE.Clock();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


scene.add(directionalLight);
scene.add(ambientLight);
scene.add(hemisphereLight);

return {scene,camera,renderer,controls,clock};

}