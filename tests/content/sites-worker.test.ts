import { describe, expect, it } from "vitest";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

describe("Sites static worker", () => {
  it("serves the requested portfolio asset through the hosting asset binding", async () => {
    let workerModule:
      | { default: { fetch(request: Request, env: unknown): Promise<Response> } }
      | undefined;

    try {
      workerModule = await import("../../worker/sites-static.js");
    } catch {
      workerModule = undefined;
    }

    expect(workerModule?.default).toBeDefined();

    const response = await workerModule!.default.fetch(
      new Request("https://portfolio.test/projects/sentinel/"),
      {
        ASSETS: {
          fetch: async (request: Request) =>
            new Response(new URL(request.url).pathname, {
              headers: { "content-type": "text/plain" },
            }),
        },
      },
    );

    expect(response.status).toBe(200);
    expect(await response.text()).toBe("/projects/sentinel/");
  });

  it("places generated static pages in the client asset directory", async () => {
    let buildModule:
      | { prepareSitesBuild(distDirectory: string): Promise<void> }
      | undefined;

    try {
      buildModule = await import("../../scripts/prepare-sites-build.mjs");
    } catch {
      buildModule = undefined;
    }

    expect(buildModule?.prepareSitesBuild).toBeDefined();

    const testDirectory = await mkdtemp(join(tmpdir(), "portfolio-sites-build-"));
    const distDirectory = join(testDirectory, "dist");

    try {
      await mkdir(join(distDirectory, "projects", "sentinel"), {
        recursive: true,
      });
      await writeFile(join(distDirectory, "index.html"), "home", "utf8");
      await writeFile(
        join(distDirectory, "projects", "sentinel", "index.html"),
        "sentinel",
        "utf8",
      );

      await buildModule!.prepareSitesBuild(distDirectory);

      expect(
        await readFile(join(distDirectory, "client", "index.html"), "utf8"),
      ).toBe("home");
      expect(
        await readFile(
          join(
            distDirectory,
            "client",
            "projects",
            "sentinel",
            "index.html",
          ),
          "utf8",
        ),
      ).toBe("sentinel");
    } finally {
      await rm(testDirectory, { recursive: true, force: true });
    }
  });
});
