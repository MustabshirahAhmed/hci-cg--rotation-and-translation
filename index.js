import * as THREE from 'three';
import {OrbitControls} from "jsm/controls/OrbitControls.js";
const w = window.innerWidth;
const h = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const fov = 80;
const aspect = w / h;
const near = 0.1;
const far = 10;
const camera = new THREE.PerspectiveCamera(fov , aspect , near , far); 
camera.position.z = 2;

const scene = new THREE.Scene();

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.damopingFactor = 0.05;

const geo = new THREE.IcosahedronGeometry(1.0, 2);
const mat = new THREE.MeshStandardMaterial({ 
    color: 0xa9c3ff ,
    flatShading: true
});


const hemilight = new THREE.HemisphereLight(0xffffff, 0x000000, 1.0);
scene.add(hemilight);
const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

const wiremat = new THREE.MeshBasicMaterial({
    color: 0x000000 ,
    wireframe: true
});
const wiremesh = new THREE.Mesh(geo, wiremat);
mesh.add(wiremesh);

const ROT_STEP = THREE.MathUtils.degToRad(5);
const TRANS_STEP = 0.1;
const activeKeys = new Set();

window.addEventListener('keydown', (event) => {
  if (['x','X','y','Y','z','Z','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)) {
    activeKeys.add(event.key);
    event.preventDefault();
  }
});
window.addEventListener('keyup', (event) => {
  activeKeys.delete(event.key);
});

function applyControls() {
  if (activeKeys.has('x')) mesh.rotateX(ROT_STEP);
  if (activeKeys.has('X')) mesh.rotateX(-ROT_STEP);
  if (activeKeys.has('y')) mesh.rotateY(ROT_STEP);
  if (activeKeys.has('Y')) mesh.rotateY(-ROT_STEP);
  if (activeKeys.has('z')) mesh.rotateZ(ROT_STEP);
  if (activeKeys.has('Z')) mesh.rotateZ(-ROT_STEP);

  if (activeKeys.has('ArrowUp')) mesh.position.y += TRANS_STEP;
  if (activeKeys.has('ArrowDown')) mesh.position.y -= TRANS_STEP;
  if (activeKeys.has('ArrowLeft')) mesh.position.x -= TRANS_STEP;
  if (activeKeys.has('ArrowRight')) mesh.position.x += TRANS_STEP;
}

function renderScene() {
  renderer.render(scene, camera);
  controls.update();
}
renderScene();

setInterval(() => {
  if (activeKeys.size > 0) {
    applyControls();
    renderScene();
  }
}, 16);