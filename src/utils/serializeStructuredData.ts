export function serializeStructuredData(structuredData: Record<string, unknown>) {
  return JSON.stringify(structuredData).replace(/</g, "\\u003c");
}
