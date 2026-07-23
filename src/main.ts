// import * as THREE from 'three';
// import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
// import Stats from 'three/addons/libs/stats.module.js';
// import {GUI} from 'dat.gui';


// const scene = new THREE.Scene();

// const camera = new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
// camera.position.z = 1.5;
// scene.add(camera);

// const renderer = new THREE.WebGLRenderer();
// renderer.setSize(window.innerWidth,window.innerHeight);
// document.body.appendChild(renderer.domElement);

// const axesHelper = new THREE.AxesHelper(3);
// scene.add(axesHelper);

// // construccion de cuerpos geometricos
// const boxGemeometry = new THREE.BoxGeometry();
// const material = new THREE.MeshNormalMaterial({wireframe : true});

// const cube = new THREE.Mesh(boxGemeometry,material);
// scene.add(cube);

// const stats = new Stats();
// document.body.appendChild(stats.dom);

// const gui = new GUI();

// const cubeFolder = gui.addFolder("Cube");
// cubeFolder.add(cube.scale, "x",0.5,5);
// cubeFolder.add(cube.scale, "y",0.5,5);
// cubeFolder.add(cube.scale, "z",0.5,5);

// const cameraFolder = gui.addFolder("Camera");
// cameraFolder.add(camera.position,"z",1,12);

// const controls = new OrbitControls(camera,renderer.domElement);

// function animated(){
//     requestAnimationFrame(animated);
//     cube.rotation.y += 0.01;
//     cube.rotation.x +=0.01;
//     renderer.render(scene,camera);
//     controls.update();
//     stats.update();
// }

// animated();







import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import Stats from 'three/addons/libs/stats.module.js'
import {GUI} from 'dat.gui';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
camera.position.set(0,0,1);


const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth,window.innerHeight);
document.body.appendChild(renderer.domElement);

const stats = new Stats();
document.body.appendChild(stats.dom);

const controls = new OrbitControls(camera,renderer.domElement);

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshNormalMaterial({wireframe: true});

const cube = new THREE.Mesh(geometry,material);
scene.add(cube);

const gui = new GUI();
const cameraFolder = gui.addFolder("Camera");
cameraFolder.add(camera.position, "z",1,15);

const cubeFolder = gui.addFolder("Cube");
cubeFolder.add(cube.scale,"x",0,10);
cubeFolder.add(cube.scale,"y",0,10);
cubeFolder.add(cube.scale,"z",0,10);


function animated(){
    requestAnimationFrame(animated);
    cube.rotation.y +=0.02;
    renderer.render(scene,camera);
    stats.update();
    controls.update();
}

animated();
