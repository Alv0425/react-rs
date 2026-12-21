import type { SetURLSearchParams } from 'react-router-dom';
const FILTER_KEYS = ['search', 'status', 'species'] as const;

/**
 * form submitting handler: resets pagination to page 1, and updates url search params (using react router)
 * Automatically synchronizes the active page state with page search parameter
 *
 * @param `e`- form submit event
 * @param `isCooldown` - cooldown flag
 * @param `setSearchParams` - function updating url search params
 */
export const searchSubmit = (
  e: React.SubmitEvent<HTMLFormElement>,
  isCoolDown: boolean,
  setSearchParams: SetURLSearchParams,
): void => {
  e.preventDefault();
  if (isCoolDown) return;

  const formData = new FormData(e.currentTarget);

  setSearchParams((prev: URLSearchParams): URLSearchParams => {
    const nextParams = new URLSearchParams(prev);
    nextParams.set('page', '1');

    FILTER_KEYS.forEach((key: (typeof FILTER_KEYS)[number]): void => {
      const value = formData.get(key);
      const trimmed = typeof value === 'string' ? value.trim() : '';

      if (trimmed) {
        nextParams.set(key, trimmed);
      } else {
        nextParams.delete(key);
      }
    });

    return nextParams;
  });
};
