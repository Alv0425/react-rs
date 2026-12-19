import { FILTER_OPTIONS } from './filter-options';
import styles from './searchbar.module.css';

export function Filter({ type }: { type: 'Status' | 'Species' }) {
  const options = FILTER_OPTIONS[type];

  return (
    <select id={`${type}-select`} className={styles.select}>
      <option className={styles.select__option} value="">{`${type}: Any`}</option>
      {options.map((option) => (
        <option key={`${type}-${option}-option`} value={option} className={styles.select__option}>
          {option}
        </option>
      ))}
    </select>
  );
}
