import type { ArchipelagoOptions } from '../embed/mountArchipelago';
import { brandAtlas } from './brands';
import { displayRatio } from '../effects/pixelPass';
import { createTownView } from '../engine/render';
import { createSignals } from '../engine/life/signals';
import { island } from './terrain';
import { siteFrame, seed } from '../config/islands';
import { chapter } from './kit';
import { film } from '../islands/FilmIsland';
import { mumbai } from '../islands/MumbaiIsland';
import { bangalore } from '../islands/BangaloreIsland';
import { sydney } from '../islands/SydneyIsland';
import { controller } from '../config/camera';
import { harbour } from '../world/boats';
import { crossings } from '../world/crossings';
import { BuildSequence, COMPLETE, clamp01, LAUNCH, ENVIRONMENT_DURATION } from '../effects/buildTimeline';

export function createArchipelagoScene(
  canvas: HTMLCanvasElement,
  { waitForBuild, onFirstFrame, onReady, onReplay, onSelectChapter, onError }: Omit<ArchipelagoOptions, 'container'>,
) {
  const atlas = brandAtlas(onError);
  const kiosk = { open: false };
  let disposed = false,
    ready = false,
    first = true,
    raf = 0;
  const timeline = new BuildSequence();
  const cleanup: (() => void)[] = [atlas.dispose];
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    for (const release of cleanup.reverse()) release();
    cleanup.length = 0;
  }
  try {
    const view = createTownView(canvas, {
      displayAtlas: atlas.texture,
      groundStageProps: true,
      diorama: true,
      pixelRatio: displayRatio(),
      shores: timeline.shores,
      isletWave: timeline.isletWave,
    });
    cleanup.push(() => view.dispose());
    const signals = createSignals(seed);
    signals.hold('day');
    signals.holdSeason('summer');
    signals.holdWeather('clear');
    signals.settleWeather();
    const ambient = island(view, timeline);
    const traffic = harbour(view.stage);
    [film, mumbai, bangalore, sydney(kiosk)].forEach((build, i) =>
      chapter(view.stage, siteFrame(i), build, timeline, i),
    );
    crossings(view.stage, timeline);
    const camera = controller(
      view,
      () => {
        kiosk.open = !kiosk.open;
      },
      timeline.shores,
      onSelectChapter,
    );
    cleanup.push(camera.dispose);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let last: number | undefined,
      clock = 0,
      idle = 0,
      sailing = 0,
      held = Boolean(waitForBuild),
      skipBuild = false;

    function startBuild(skip = false) {
      held = false;
      skipBuild = skip;
      ready = false;
      timeline.replay();
      sailing = 0;
    }

    function replayBuild() {
      if (disposed) return;
      camera.reset();
      onReplay();
      startBuild();
    }
    function setActive(active: boolean) {
      if (disposed || active === Boolean(raf)) return;
      last = undefined;
      if (active) raf = requestAnimationFrame(frame);
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function frame(now: number) {
      try {
        render(now);
        if (!disposed && raf) raf = requestAnimationFrame(frame);
      } catch {
        onError();
        dispose();
      }
    }

    function render(now: number) {
      const dt = last === undefined ? 0 : Math.max(0, (now - last) / 1000);
      clock += dt * 1000;
      last = now;
      const step = reduced.matches ? 0 : Math.min(0.1, dt);
      idle += step;
      signals.advance(step);
      camera.update(now);
      // Some drivers compile the first draw asynchronously. Start only after a warm frame.
      if (view.started?.() === false) {
        view.canvas.style.opacity = '0';
        view.render(signals);
        return;
      }
      const elapsed = held ? 0 : timeline.sample(clock, idle, reduced.matches || skipBuild);
      const fade = clamp01(elapsed / ENVIRONMENT_DURATION);
      view.canvas.style.opacity = String(fade * fade * (3 - 2 * fade));
      if (elapsed > LAUNCH) sailing += step;
      traffic(sailing, elapsed);
      ambient(idle, elapsed);
      view.render(signals);
      if (first) {
        first = false;
        onFirstFrame();
      }
      if (!ready && elapsed >= COMPLETE && atlas.ready()) {
        ready = true;
        onReady();
      }
    }
    setActive(true);
    return {
      replayBuild,
      getCameraPose: camera.getCameraPose,
      focus: camera.focus,
      setActive,
      startBuild,
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
