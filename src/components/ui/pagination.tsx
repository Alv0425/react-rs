import styles from './pagination.module.css';
import { usePagination } from '../../hooks/usePagination';

interface PaginationProps {
  totalPages: number;
}

export function Pagination({ totalPages }: PaginationProps) {
  const pagination = usePagination(totalPages);
  if (!pagination) return null;

  const { isLoading, pageNumbers, currentPage, handlePageChange } = pagination;
  return (
    <div className={styles.pagination}>
      <p className={styles.pagination__label}>{`Page ${currentPage} of ${totalPages}`}</p>
      <button
        type="button"
        className={styles.pagination__button}
        disabled={isLoading || currentPage <= 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        &lt;
      </button>
      {pageNumbers.map((page) => (
        <button
          key={page}
          type="button"
          disabled={isLoading}
          className={`${styles.pagination__button} ${page === currentPage ? styles.active : ''}`}
          onClick={() => handlePageChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        className={styles.pagination__button}
        disabled={isLoading || currentPage >= totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        &gt;
      </button>
    </div>
  );
}
