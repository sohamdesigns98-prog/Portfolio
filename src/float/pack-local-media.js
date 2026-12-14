import { readdir, readFile, writeFile } from 'node:fs/promises';

// Direct file previews need origin-clean textures. HTTP previews use individual assets.
const directory = new URL('../../public/float/media/', import.meta.url);
const output = new URL('../../public/float/local-media.js', import.meta.url);
const names = (await readdir(directory)).filter(name => /^(photo-\d+\.jpg|motion-\d+\.mp4|about-.+\.(jpg|jpeg|png))$/.test(name)).sort();
const media = {};
for (const name of names) {
  const bytes = await readFile(new URL(name, directory));
  const type = name.endsWith('.jpg') ? 'image/jpeg' : 'video/mp4';
  media[name] = `data:${type};base64,${bytes.toString('base64')}`;
}
await writeFile(output, `window.floatLocalMedia = ${JSON.stringify(media)};\n`);
