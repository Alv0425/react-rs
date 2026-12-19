/**
 * Returns an array of neighboring around the current one
 *
 * @param {number} totalPages -- total number of pages
 * @param {number} currentPage -- current page
 * @param {number} length -- number of visible pages in the array (default = 3)
 */
export const getPages = (totalPages: number, currentPage: number, length: number = 3): number[] => {
  if (totalPages <= length) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (totalPages <= 0) return [];

  const min = Math.max(1, Math.min(currentPage - 1, totalPages - length + 1));
  return Array.from({ length }, (_, i) => min + i);
};
