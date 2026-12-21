/*! Mini Island — https://github.com/sohamdesigns98-prog/Mini-Island
 * MIT License
 *
 * Copyright (c) 2026 Derek Yao and contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import { createArchipelagoScene } from '../scene/ArchipelagoScene';
import type { Chapter } from '../config/islands';
export type { Chapter };

export interface ArchipelagoOptions {
  container: HTMLElement;
  waitForBuild?: boolean;
  onFirstFrame: () => void;
  onReady: () => void;
  onReplay: () => void;
  onError: () => void;
  onSelectChapter: (chapter: Chapter) => void;
}

export function mountArchipelago({ container, ...callbacks }: ArchipelagoOptions) {
  const canvas = document.createElement('canvas');
  canvas.tabIndex = -1;
  canvas.setAttribute(
    'aria-label',
    'Career archipelago. Drag to orbit, scroll over the canvas to zoom, press R to replay.',
  );
  canvas.style.opacity = '0';
  const context = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    depth: true,
    stencil: false,
    powerPreference: 'high-performance',
  });
  if (!context) throw new Error('WebGL 2 is unavailable.');

  const events = new AbortController();
  const { signal } = events;
  container.append(canvas);
  try {
    // The landing viewport is locked. Let the canvas zoom on hover and keep browser zoom shortcuts.
    canvas.addEventListener('wheel', event => {
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        event.stopImmediatePropagation();
      }
    }, { capture: true, passive: true, signal });
    canvas.addEventListener('webglcontextlost', callbacks.onError, { signal });

    const scene = createArchipelagoScene(canvas, callbacks);
    return {
      canvas,
      ...scene,
      dispose() {
        events.abort();
        scene.dispose();
        canvas.remove();
      },
    };
  } catch (error) {
    events.abort();
    if (!context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext();
    canvas.remove();
    throw error;
  }
}
