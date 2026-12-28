import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { ThemeProvider } from '../theme-context/theme-context';
import { routes } from '../router/router';

export function renderWithRouter(initialEntries = ['/react-rs/state-management/']) {
  const testRouter = createMemoryRouter(routes, { initialEntries });

  return render(
    <ThemeProvider>
      <RouterProvider router={testRouter} />
    </ThemeProvider>,
  );
}
