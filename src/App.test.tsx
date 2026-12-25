import { render, screen } from '@testing-library/react';
import { App } from './App';
import { ThemeProvider } from './theme-context/theme-context';

describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );
    expect(screen.getByRole('heading', { name: /Mini shop/iu })).toBeInTheDocument();
  });
});
