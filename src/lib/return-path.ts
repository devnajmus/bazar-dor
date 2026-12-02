export function returnPath(value: unknown) {
  return typeof value === "string" && /^\/(?:product\/[a-z0-9-]+|profile(?:\/edit)?)$/.test(value) ? value : "/";
}
