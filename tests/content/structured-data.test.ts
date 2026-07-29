import { describe, expect, it } from "vitest";
import { serializeStructuredData } from "../../src/utils/serializeStructuredData";

describe("structured data serialization", () => {
  it("serializes values without emitting a script-closing sequence", () => {
    const structuredData = {
      description: "</script><script>alert('structured data')</script>",
    };

    const serialized = serializeStructuredData(structuredData);

    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>\\u003cscript>");
    expect(JSON.parse(serialized)).toEqual(structuredData);
  });
});
