import { useNavigation, useSearchParams } from 'react-router-dom';
import { getPages } from '../utils/getPages';

/**
 * custom hook for managing URL query parameter-based pagination.
 * Automatically synchronizes the active page state with page search parameter
 *
 * @param totalPages - total number of pages
 * @returns object containing pagination state and handlers:
 * - `isLoading`: indicates when router is loading data (via loaders)
 * - `pageNumbers`: array of page numbers visible on buttons
 * - `currentPage`: current active page number
 * - `handlePageChange`: updates url to navigate to a new page
 *
 */
export function usePagination(totalPages: number) {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
  if (totalPages <= 1) return null;

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const nextParams = new URLSearchParams(prev);
      nextParams.set('page', newPage.toString());
      return nextParams;
    });
  };

  const pageNumbers = getPages(totalPages, currentPage);

  return {
    isLoading,
    pageNumbers,
    currentPage,
    handlePageChange,
  };
}
