import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

const reservedDirectories = new Set([".openai", "client", "server"]);

export async function prepareSitesBuild(distDirectory) {
  const clientDirectory = join(distDirectory, "client");

  await rm(clientDirectory, { recursive: true, force: true });
  await mkdir(clientDirectory, { recursive: true });

  for (const entry of await readdir(distDirectory, { withFileTypes: true })) {
    if (reservedDirectories.has(entry.name)) {
      continue;
    }

    await cp(
      join(distDirectory, entry.name),
      join(clientDirectory, entry.name),
      { recursive: true },
    );
  }
}
