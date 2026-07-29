import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { prepareSitesBuild } from "./prepare-sites-build.mjs";

const distDirectory = fileURLToPath(new URL("../dist/", import.meta.url));

await prepareSitesBuild(distDirectory);
await mkdir(new URL("../dist/server/", import.meta.url), { recursive: true });
await copyFile(
  new URL("../worker/sites-static.js", import.meta.url),
  new URL("../dist/server/index.js", import.meta.url),
);
