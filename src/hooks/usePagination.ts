import { useNavigation, useSearchParams } from 'react-router-dom';
import { getPages } from '../utils/getPages';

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
