import { describe, expect, it } from "vitest";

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
});
