import * as THREE from "three";
import { AsciiEffect } from "three/addons/effects/AsciiEffect.js";
// import { OrbitControls } from "jsm/controls/OrbitControls.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";

// Three requirements for Three.JS: renderer, camera, scene object
const w = window.innerWidth;
const h = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);

// INSERTING ASCII HERE
// ASCII effect
const effect = new AsciiEffect(renderer, " .:-=+*#%@", {
  invert: true,
  resolution: 0.2,
});
effect.setSize(w, h);
effect.domElement.style.color = "white";
effect.domElement.style.backgroundColor = "black";
//-------------------------

// other option: create canvas element in html (not doing that though)
//  CHANGING renderer.domElement TO effect.domElement
// Source - https://stackoverflow.com/a/62571559
// Posted by zufrieden, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-08, License - CC BY-SA 4.0

document.getElementById("headerId").appendChild(effect.domElement);
// document.body.appendChild(effect.domElement);

//now camera
// const fov = 85;
const aspect = w / h;
const frustrum = 10;
//where it starts rendering
const near = 0.001;
//where it stops rendering
const far = 200;
// (aspect * frustrum) / -2
// frustrum /
const divVal = 6.5;
const left = (aspect * frustrum) / -divVal;
const right = (aspect * frustrum) / divVal;
const top = frustrum / divVal;
const bottom = frustrum / -divVal;

// const left = w / -450;
// const right = w / 450;
// const top = h / 450;
// const bottom = h / -450;

const camera = new THREE.OrthographicCamera(
  left,
  right,
  top,
  bottom,
  near,
  far,
);
camera.position.set(0, 0, 2);
// const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
// camera.position.z = 2.25;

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

const light = new THREE.PointLight(0xffffff, 60, 20);
light.position.set(2.5, 3, 2.5);
scene.add(light);

const loader = new FontLoader();
const font = await loader.loadAsync("fonts/Google_Sans_Regular.json");
const geometry = new TextGeometry("The Fall of Google", {
  font: font,
  size: 40,
  depth: 1,
  curveSegments: 12,
});
const textMat = new THREE.MeshBasicMaterial({ color: 0xfff });
const textMesh = new THREE.Mesh(geometry, textMat);
scene.add(textMesh);
textMesh.position.set(-2.65, -1.3, 1.9);
textMesh.scale.set(0.01, 0.01, 0.0001);

// calls repeated rendering
function animate(t = 0) {
  requestAnimationFrame(animate);
  // mesh.rotation.y = t * 0.0001;
  // mesh.rotation.x = t * 0.0001;

  wireMesh.rotation.y = t * 0.00005;
  wireMesh.rotation.x = t * 0.00005;
  // mesh.scale.setScalar(Math.cos(t * 0.001) + 1.0);
  effect.render(scene, camera);
  // controls.update();
}

animate();
