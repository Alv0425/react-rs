import { useSearchParams } from 'react-router-dom';
import styles from './pagination.module.css';
import { getPages } from '../../utils/getPages';

interface PaginationProps {
  totalPages: number;
}

export function Pagination({ totalPages }: PaginationProps) {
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

  return (
    <div className={styles.pagination}>
      <p className={styles.pagination__label}>{`Page ${currentPage} of ${totalPages}`}</p>
      <button
        type="button"
        className={styles.pagination__button}
        disabled={currentPage <= 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        &lt;
      </button>
      {pageNumbers.map((page) => (
        <button
          key={page}
          type="button"
          className={`${styles.pagination__button} ${page === currentPage ? styles.active : ''}`}
          onClick={() => handlePageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        className={styles.pagination__button}
        disabled={currentPage >= totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        &gt;
      </button>
    </div>
  );
}
