export function hasItems(array) {
  if (!Array.isArray(array)) {
    return false;
  }

  return array.some((item) => typeof item === "string" && item.trim() !== "");
}
