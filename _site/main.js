import * as THREE from "three";
import { AsciiEffect } from "three/addons/effects/AsciiEffect.js";
import { OrbitControls } from "jsm/controls/OrbitControls.js";

// Three requirements for Three.JS: renderer, camera, scene object
const w = window.innerWidth;
const h = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);

// INSERTING ASCII HERE
// ASCII effect
const effect = new AsciiEffect(renderer, " .:-=+*#%@", {
  invert: true,
});
effect.setSize(w, h);
effect.domElement.style.color = "white";
effect.domElement.style.backgroundColor = "black";
//-------------------------

// other option: create canvas element in html (not doing that though)
//  CHANGING renderer.domElement TO effect.domElement
document.body.appendChild(effect.domElement);

//now camera
const fov = 75;
const aspect = w / h;
//where it starts rendering
const near = 0.1;
//where it stops rendering
const far = 10;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 2.25;

//now scene
const scene = new THREE.Scene();

// Yay orbit controls
// const controls = new OrbitControls(camera, effect.domElement);
// controls.enableDamping = true;
// controls.dampingFactor = 0.03;

const geo = new THREE.IcosahedronGeometry(1.0, 2);
const geo2 = new THREE.IcosahedronGeometry(1.25, 2);
const mat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
});
const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

const wireMat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  wireframe: true,
});
const wireMesh = new THREE.Mesh(geo2, wireMat);
const wireMeshSmall = new THREE.Mesh(geo, wireMat);
// So it doesn't flicker inside the other mesh
wireMeshSmall.scale.setScalar(1.001);
// mesh.add adds it as a child so I don't have to rotate it separately
mesh.add(wireMeshSmall);
scene.add(wireMesh);

// const hemiLight = new THREE.HemisphereLight(0xab006c, 0xe68e00);
// scene.add(hemiLight);

const light = new THREE.PointLight(0xffffff, 60, 20);
light.position.set(2.5, 3, 2.5);
scene.add(light);

// calls repeated rendering
function animate(t = 0) {
  requestAnimationFrame(animate);
  mesh.rotation.y = t * 0.0001;
  mesh.rotation.x = t * 0.0001;

  wireMesh.rotation.y = t * 0.00005;
  wireMesh.rotation.x = t * 0.00005;
  // mesh.scale.setScalar(Math.cos(t * 0.001) + 1.0);
  effect.render(scene, camera);
  controls.update();
}

animate();

//  ALL EFFECT STUFF BELOW --------------------- (for tracking changes)
// ASCII effect
// const effect = new AsciiEffect(renderer, " .:-=+*#%@", { invert: true });
// effect.setSize(width, height);
// effect.domElement.style.color = "white";
// effect.domElement.style.backgroundColor = "black";

// document.body.appendChild(effect.domElement);

// renderer.setAnimationLoop(animate);

// function animate(time) {
//   mesh.rotation.x = time / 2000;
//   mesh.rotation.y = time / 1000;
//   effect.render(scene, camera);
// }
