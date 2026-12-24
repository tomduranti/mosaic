export function randomiseIndex(arr) {
  if (!Array.isArray(arr)) return;
  return Math.floor(Math.random() * arr.length);
}
