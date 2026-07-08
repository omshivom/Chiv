// Defensive JSON extraction for model output. Models occasionally wrap JSON in
// ```json fences or add a stray sentence — pull out the first {...} or [...].
export function extractJson<T>(text: string): T {
  const cleaned = text.trim().replace(/^```(?:json)?/i, "").replace(/```$/, "");
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    // Fall back to slicing the outermost object/array.
    const start = cleaned.search(/[{[]/);
    const lastObj = cleaned.lastIndexOf("}");
    const lastArr = cleaned.lastIndexOf("]");
    const end = Math.max(lastObj, lastArr);
    if (start !== -1 && end !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as T;
    }
    throw new Error("Could not parse JSON from model output");
  }
}
