import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function createScene(stage) {
  const scene = new THREE.Scene();
  const background = getComputedStyle(stage).backgroundColor;
  scene.background = new THREE.Color(background);
  scene.fog = new THREE.Fog(background, 88, 190);

  const camera = new THREE.PerspectiveCamera(42, stage.clientWidth / stage.clientHeight, 0.1, 600);
  const initialCameraPosition = new THREE.Vector3(0, 0, 70);
  camera.position.copy(initialCameraPosition);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.outputEncoding = THREE.sRGBEncoding;
  stage.appendChild(renderer.domElement);
  resizeRenderer(camera, renderer, stage);

  const controls = new OrbitControls(camera, stage);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enableZoom = true;
  controls.minDistance = 25;
  controls.maxDistance = 160;
  controls.rotateSpeed = 0.42;
  controls.zoomSpeed = 0.72;
  controls.panSpeed = 0.45;

  scene.add(new THREE.AmbientLight("#ffffff", 0.86));

  const keyLight = new THREE.DirectionalLight("#ffffff", 0.34);
  keyLight.position.set(10, 18, 42);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight("#eef3f6", 0.14);
  fillLight.position.set(-36, 8, 30);
  scene.add(fillLight);

  const archiveGroup = new THREE.Group();
  scene.add(archiveGroup);

  const floor = new THREE.Mesh(
    new THREE.CircleBufferGeometry(96, 96),
    new THREE.MeshBasicMaterial({
      color: "#eceae4",
      transparent: true,
      opacity: 0.08,
      depthWrite: false
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -44;
  scene.add(floor);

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
