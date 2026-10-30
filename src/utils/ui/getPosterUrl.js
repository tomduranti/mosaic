export const getPosterUrl = path => {
  if (!path || typeof path !== 'string' || path.length === 0) return;
  return `https://image.tmdb.org/t/p/w500${path}`;
};
  