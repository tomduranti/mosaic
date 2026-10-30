export const isMovie = item => {
  if (Array.isArray(item) || typeof item !== "object" || !item) return;
  return item.media_type === 'movie' || item.video !== undefined;
};
  
