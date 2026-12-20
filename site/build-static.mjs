import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { basename, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL(".", import.meta.url));
const root = resolve(site, "..");
const dist = join(site, "dist");

function publicFile(path) {
  const name = basename(path);
  return !name.startsWith(".") && name !== "node_modules" && name !== "README.md" &&
    !/^(?:credentials?|secrets?|service-account)\./i.test(name) &&
    !/\.(?:mov|pem|pfx|p12|key|map|sw[op]|tmp|bak)$|~$/i.test(name);
}

function copy(source, target) {
  return cp(source, target, { recursive: true, filter: publicFile });
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist);
for (const entry of await readdir(site, { withFileTypes: true })) {
  if (entry.isFile() && entry.name !== "framer-local.js" && /^(?:\.html|\.css|\.js)$/.test(extname(entry.name))) {
    await copy(join(site, entry.name), join(dist, entry.name));
  }
}

await copy(join(site, "data"), join(dist, "data"));
await copy(join(site, "lab"), join(dist, "lab"));
await copy(join(root, "assets"), join(dist, "assets"));

// The saved Framer pages still refer to /site/assets.
await copy(join(site, "assets"), join(dist, "site", "assets"));
await copy(join(root, "site-framer"), join(dist, "site-framer"));

const aboutMedia = ["photo-10.jpg", "about-03.jpg", "about-02.jpg", "motion-02.mp4", "motion-02.jpg"];
const mediaPath = join("public", "float", "media");
await mkdir(join(dist, mediaPath), { recursive: true });
for (const file of aboutMedia) {
  await copy(join(root, mediaPath, file), join(dist, mediaPath, file));
}
