(() => {
  const cat = document.querySelector('.resume-cat');
  const context = cat.getContext('2d');
  if (!context) return;

  const sprite = new Image();
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // Crop each pose to the same box, centered on the cat and aligned at its feet.
  const poses = [
    [251, 315], [508, 314], [761, 314], [1018, 314],
    [248, 580], [506, 572], [759, 572], [1018, 574],
  ];
  const rest = [
    [4, 400], [5, 350], [6, 350], [7, 2600], [6, 220], [5, 220], [4, 280],
  ];
  const restDuration = rest.reduce((total, [, duration]) => total + duration, 0);
  let currentFrame = -1;
  let distance = 0;
  let elapsed = 0;
  let lastTick;
  let request;
  let headingRight = true;

  function draw(frame, position = 0, facing = 1) {
    if (currentFrame !== frame) {
      const [center, ground] = poses[frame];
      const width = cat.width * 6;
      const height = cat.height * 6;
      context.clearRect(0, 0, cat.width, cat.height);
      context.drawImage(sprite, center - width / 2, ground - height, width, height, 0, 0, cat.width, cat.height);
      currentFrame = frame;
    }
    cat.style.transform = `translateX(${Math.round(position)}px) scaleX(${facing})`;
  }

  function tick(now) {
    if (lastTick !== undefined) elapsed += now - lastTick;
    lastTick = now;

    const walkDuration = Math.max(1800, distance / 0.064);
    if (elapsed >= walkDuration + restDuration) {
      elapsed = 0;
      headingRight = !headingRight;
    }

    if (elapsed < walkDuration) {
      const progress = elapsed / walkDuration;
      draw(Math.floor(elapsed / 140) % 4, distance * (headingRight ? progress : 1 - progress), headingRight ? 1 : -1);
    } else {
      let restTime = elapsed - walkDuration;
      for (const [frame, duration] of rest) {
        if (restTime < duration) {
          draw(frame, headingRight ? distance : 0, headingRight ? 1 : -1);
          break;
        }
        restTime -= duration;
      }
    }

    request = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(request);
    lastTick = undefined;
    if (reduceMotion.matches) {
      elapsed = 0;
      headingRight = true;
      draw(0);
    } else if (!document.hidden) {
      request = requestAnimationFrame(tick);
    }
  }

  sprite.addEventListener('load', () => {
    const track = cat.parentElement;
    const measure = () => {
      distance = Math.max(0, track.clientWidth - cat.width);
    };

    context.imageSmoothingEnabled = false;
    draw(0);
    cat.hidden = false;
    measure();
    new ResizeObserver(measure).observe(track);
    reduceMotion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncMotion);
    syncMotion();
  }, { once: true });

  sprite.src = cat.dataset.sprite;
})();
