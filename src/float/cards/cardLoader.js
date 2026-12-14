import * as THREE from "three";

import { seededRandom, randomBetween } from "../utils/random.js";
import { getArchivePosition, generateCameraSpecs } from "./cardLayout.js";
import { applyRoundedCorners } from "./cardShader.js";
import { pauseCardFloat, startCardFloat } from "./cardAnimation.js";

const textureLoader = new THREE.TextureLoader();

function loadImageTexture(url) {
  return new Promise((resolve, reject) => {
    textureLoader.load(url, resolve, undefined, reject);
  });
}

function loadVideoTexture(url) {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.src = url;
    video.addEventListener("loadedmetadata", () => {
      const texture = new THREE.VideoTexture(video);
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.format = THREE.RGBFormat;
      resolve({ texture, video, width: video.videoWidth || 16, height: video.videoHeight || 9 });
    }, { once: true });
    video.addEventListener("error", reject, { once: true });
    video.load();
  });
}

function loadMediaTexture(media) {
  if (media.type === "video") return loadVideoTexture(media.url);
  return loadImageTexture(media.url).then((texture) => ({
    texture,
    width: texture.image.width,
    height: texture.image.height
  }));
}

export function createCardLoader({ renderer, archiveGroup, mediaList, placeCard, onCardLoaded, motionEnabled }) {
  const allPlanes = [];
  let disposed = false;
  let playing = false;
  let loadedCount = 0;

  function loadMediaPlane(media, index) {
    const random = seededRandom(19000 + index * 97);

    loadMediaTexture(media).then((mediaTexture) => {
      const texture = mediaTexture.texture;
      if (disposed) {
        texture.dispose();
        mediaTexture.video?.removeAttribute("src");
        mediaTexture.video?.load();
        return;
      }
      texture.encoding = THREE.sRGBEncoding;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

      const aspect = mediaTexture.width / mediaTexture.height;
      const baseHeight = randomBetween(random, 8, 22);
      const displayScale = randomBetween(random, 0.42, 0.68);
      const width = baseHeight * aspect;
      const geometry = new THREE.PlaneBufferGeometry(width, baseHeight);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        color: "#ffffff",
        side: THREE.DoubleSide,
        toneMapped: false,
        alphaTest: 0.001
      });

      applyRoundedCorners(material, width, baseHeight);

      const plane = new THREE.Mesh(geometry, material);
      const archivePosition = getArchivePosition(random, index, mediaList.length);
      const position = placeCard(archivePosition, index);
      const scale = Math.min(displayScale, (position.maxWidth ?? Infinity) / width);

      plane.scale.setScalar(scale);
      plane.position.set(position.x, position.y, position.z);
      plane.rotation.set(
        randomBetween(random, -0.045, 0.045),
        randomBetween(random, -0.18, 0.18),
        randomBetween(random, -0.35, 0.35)
      );

      plane.userData = {
        title: `Archive ${String(index + 1).padStart(3, "0")} · ${media.type}`,
        archivePosition,
        archiveScale: displayScale,
        index,
        baseScale: scale,
        baseY: plane.position.y,
        baseZ: plane.position.z,
        homePosition: { x: position.x, y: position.y, z: position.z },
        homeRotation: { x: plane.rotation.x, y: plane.rotation.y, z: plane.rotation.z },
        hoverTarget: 0,
        stackHighlight: 0,
        video: mediaTexture.video,
        specs: generateCameraSpecs(random)
      };

      archiveGroup.add(plane);
      allPlanes.push(plane);
      if (motionEnabled) startCardFloat(plane, random);
      if (playing) mediaTexture.video?.play().catch(() => {});
      loadedCount += 1;
      onCardLoaded?.(loadedCount, mediaList.length);
    }).catch(() => {
      loadedCount += 1;
      onCardLoaded?.(loadedCount, mediaList.length);
    });
  }

  mediaList.forEach((media, index) => loadMediaPlane(media, index));

  return {
    allPlanes,
    relayout() {
      for (const plane of allPlanes) {
        const { userData: data } = plane;
        const position = placeCard(data.archivePosition, data.index);
        data.homePosition = position;
        data.baseZ = position.z;
        data.baseScale = Math.min(data.archiveScale, (position.maxWidth ?? Infinity) / plane.geometry.parameters.width);
        if (plane.parent !== archiveGroup) continue;
        pauseCardFloat(plane);
        plane.position.set(position.x, position.y, position.z);
        plane.scale.setScalar(data.baseScale);
        if (motionEnabled) startCardFloat(plane, seededRandom(19000 + data.index * 97));
      }
    },
    setPlaying(value) {
      playing = value;
      allPlanes.forEach(({ userData: { video } }) => {
        if (playing) video?.play().catch(() => {});
        else video?.pause();
      });
    },
    dispose() {
      disposed = true;
      for (const plane of allPlanes) {
        const { video } = plane.userData;
        video?.pause();
        video?.removeAttribute("src");
        video?.load();
      }
    }
  };
}
