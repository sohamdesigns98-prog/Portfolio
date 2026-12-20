import * as THREE from "three";

import { seededRandom, randomBetween } from "../utils/random.js";
import { generateCameraSpecs } from "./cardLayout.js";
import { applyRoundedCorners } from "./cardShader.js";

const textureLoader = new THREE.TextureLoader();

function loadImageTexture(url) {
  return new Promise((resolve, reject) => {
    textureLoader.load(url, resolve, undefined, reject);
  });
}

function loadVideoTexture(url, onFrame) {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = url;
    video.addEventListener("loadeddata", onFrame, { once: true });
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

function loadMediaTexture(media, onFrame) {
  if (media.type === "video") return loadVideoTexture(media.url, onFrame);
  return loadImageTexture(media.url).then((texture) => ({
    texture,
    width: texture.image.width,
    height: texture.image.height
  }));
}

export function createCardLoader({ renderer, archiveGroup, mediaList, requestRender }) {
  const allPlanes = [];
  let disposed = false;
  let playing = false;

  function loadMediaPlane(media, index) {
    const random = seededRandom(19000 + index * 97);

    loadMediaTexture(media, requestRender).then((mediaTexture) => {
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
      const width = baseHeight * aspect;
      const geometry = new THREE.PlaneBufferGeometry(width, baseHeight);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        color: "#ffffff",
        side: THREE.DoubleSide,
        toneMapped: false,
        alphaTest: 0.001,
        depthWrite: false
      });

      applyRoundedCorners(material, width, baseHeight);

      const plane = new THREE.Mesh(geometry, material);
      const outer = index % 2 === 0;
      const laneCount = Math.floor((mediaList.length + Number(outer)) / 2);
      const slot = Math.floor(index / 2);
      plane.userData = {
        orbit: {
          phase: ((slot + (outer ? 0 : .45)) / laneCount) * Math.PI * 2 + randomBetween(random, -.055, .055),
          radius: (outer ? .87 : .70) + randomBetween(random, -.025, .025),
          speed: outer ? .116 : .148,
          inclination: (outer ? .85 : 2.25) + randomBetween(random, -.38, .38),
          depth: randomBetween(random, 11, 19),
          layer: outer ? 3 : -6,
          size: randomBetween(random, .61, .99),
          roll: randomBetween(random, -.16, .16)
        },
        hover: 0,
        video: mediaTexture.video,
        specs: generateCameraSpecs(random)
      };
      // The first layout pass assigns a world pose before the card can be selected.
      material.opacity = 0;
      archiveGroup.add(plane);
      allPlanes.push(plane);
      if (playing) mediaTexture.video?.play().catch(() => {});
      requestRender();
    }).catch(() => {});
  }

  mediaList.forEach((media, index) => loadMediaPlane(media, index));

  return {
    allPlanes,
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
