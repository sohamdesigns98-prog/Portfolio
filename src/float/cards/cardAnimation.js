import { gsap } from "gsap";
import { randomBetween } from "../utils/random.js";

export function pauseCardFloat(card) {
  gsap.killTweensOf(card.position);
  gsap.killTweensOf(card.rotation);
}

export function startCardFloat(card, random) {
  const floatDistance = randomBetween(random, 2, 5) * (random() > 0.5 ? 1 : -1);
  gsap.to(card.position, {
    y: card.position.y + floatDistance,
    duration: randomBetween(random, 18, 32),
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: randomBetween(random, 0, 8)
  });
  gsap.to(card.rotation, {
    z: card.rotation.z + randomBetween(random, -0.018, 0.018),
    duration: randomBetween(random, 24, 46),
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: randomBetween(random, 0, 10)
  });
}

export function restartCardFloat(card) {
  const home = card.userData.homePosition;
  const rot = card.userData.homeRotation;
  if (!home) return;
  gsap.to(card.position, {
    y: home.y + 2.5,
    duration: 22,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });
  gsap.to(card.rotation, {
    z: (rot?.z ?? 0) + 0.012,
    duration: 30,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });
}
