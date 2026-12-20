import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function createScene(stage, motionEnabled) {
  const scene = new THREE.Scene();
  const background = getComputedStyle(stage).backgroundColor;
  scene.background = new THREE.Color(background);

  const camera = new THREE.PerspectiveCamera(42, stage.clientWidth / stage.clientHeight, 0.1, 600);
  camera.position.set(0, 0, 70);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.outputEncoding = THREE.sRGBEncoding;
  stage.appendChild(renderer.domElement);
  resizeRenderer(camera, renderer, stage);

  const controls = new OrbitControls(camera, stage);
  controls.enableDamping = motionEnabled;
  controls.dampingFactor = 0.065;
  controls.enableZoom = true;
  controls.minDistance = 54;
  controls.maxDistance = 86;
  controls.minAzimuthAngle = -Math.PI / 10;
  controls.maxAzimuthAngle = Math.PI / 10;
  controls.minPolarAngle = Math.PI * 0.43;
  controls.maxPolarAngle = Math.PI * 0.57;
  controls.rotateSpeed = 0.42;
  controls.zoomSpeed = 0.72;
  controls.panSpeed = 0.45;
  const panMin = new THREE.Vector3(-7, -5, -4);
  const panMax = new THREE.Vector3(7, 5, 4);
  const panCorrection = new THREE.Vector3();
  controls.addEventListener("change", () => {
    // Translate camera and target together to keep the orbit and zoom unchanged.
    panCorrection.copy(controls.target).clamp(panMin, panMax).sub(controls.target);
    controls.target.add(panCorrection);
    camera.position.add(panCorrection);
  });

  const archiveGroup = new THREE.Group();
  scene.add(archiveGroup);

  return {
    scene,
    camera,
    renderer,
    controls,
    archiveGroup
  };
}

export function resizeRenderer(camera, renderer, stage) {
  const { clientWidth: width, clientHeight: height } = stage;
  if (!width || !height) return;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(width, height, false);
}
