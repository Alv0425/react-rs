import type { SetURLSearchParams } from 'react-router-dom';

export const handleSearchSubmit = (
  e: React.SubmitEvent<HTMLFormElement>,
  setSearchParams: SetURLSearchParams,
) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);

  const name = formData.get('name');
  const status = formData.get('status');
  const species = formData.get('species');

  setSearchParams((prev) => {
    const nextParams = new URLSearchParams(prev);
    nextParams.set('page', '1');

    if (typeof name === 'string' && name.trim()) {
      nextParams.set('name', name.trim());
    } else {
      nextParams.delete('name');
    }

    if (typeof status === 'string' && status.trim()) {
      nextParams.set('status', status.trim());
    } else {
      nextParams.delete('status');
    }

    if (typeof species === 'string' && species.trim()) {
      nextParams.set('species', species.trim());
    } else {
      nextParams.delete('species');
    }

    return nextParams;
  });
};
