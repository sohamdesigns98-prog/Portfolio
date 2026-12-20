import { gsap } from "gsap";
import { formatCameraSpecs } from "../cards/cardLayout.js";

export function createFocusController({ hero, controls, layout, motion, requestRender }) {
  const anchor = hero.querySelector("#focusSpecsAnchor");
  const specs = hero.querySelector("#focusSpecs");
  const transition = { amount: 0 };
  let selected = null;
  let closing = false;
  let labelCard;

  function finishClose() {
    selected = null;
    closing = false;
    controls.enabled = true;
    requestRender();
  }

  function focusCard(card) {
    if (!card || selected) return;
    selected = card;
    controls.enabled = false;
    hero.classList.add("is-focused");
    if (motion.matches) transition.amount = 1;
    else gsap.to(transition, { amount: 1, duration: .72, ease: "power2.inOut", overwrite: true });
    requestRender();
  }

  function unfocusCard() {
    if (!selected || closing) return;
    closing = true;
    hero.classList.remove("is-focused");
    if (motion.matches) {
      transition.amount = 0;
      finishClose();
    } else {
      gsap.to(transition, { amount: 0, duration: .75, ease: "power2.inOut", overwrite: true, onComplete: finishClose });
    }
    requestRender();
  }

  return {
    get amount() { return transition.amount; },
    get selected() { return selected; },
    focusCard,
    unfocusCard,
    finishMotion() {
      gsap.killTweensOf(transition);
      transition.amount = selected && !closing ? 1 : 0;
      if (closing) finishClose();
    },
    updateSpecs(hovered) {
      const next = selected && !closing && transition.amount > .92 ? selected : selected ? null : hovered;
      if (next && next !== labelCard) specs.textContent = formatCameraSpecs(next.userData.specs);
      labelCard = next;
      const position = next && layout.labelPosition(next, anchor.offsetWidth);
      const hidden = String(!position);
      if (anchor.getAttribute("aria-hidden") !== hidden) anchor.setAttribute("aria-hidden", hidden);
      if (position) anchor.style.transform = `translate(${position.x}px, ${position.y}px) translateX(-50%)`;
    }
  };
}
