import { fireEvent, screen } from '@testing-library/react';
import { renderWithRouter } from './utils/test-utils';

const LOCALSTORAGE_THEME_KEY = 'alv_0425_mini_shop_theme';

function cssModuleMock() {
  return {
    default: new Proxy(
      {},
      {
        get: (_target, prop) => String(prop),
      },
    ),
  };
}

vi.mock('./main.css', () => ({}));
vi.mock('./components/header/header.module.css', () => cssModuleMock());
vi.mock('./components/catalog/catalog.module.css', () => cssModuleMock());
vi.mock('./components/cart/cart.module.css', () => cssModuleMock());

beforeEach(() => {
  localStorage.clear();
});

describe('ThemeContext', () => {
  it('switches theme and saves it to localStorage', async () => {
    const { container } = renderWithRouter();

    const themeButton = await screen.findByRole('button', { name: 'theme-toggler' });
    const wrapper = container.querySelector('.app__wrapper');

    expect(wrapper).toHaveAttribute('data-theme', 'light');

    fireEvent.click(themeButton);

    expect(wrapper).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem(LOCALSTORAGE_THEME_KEY)).toBe(JSON.stringify('dark'));
  });

  it('restores saved theme from localStorage on mount', async () => {
    localStorage.setItem(LOCALSTORAGE_THEME_KEY, JSON.stringify('dark'));

    const { container } = renderWithRouter();
    const wrapper = container.querySelector('.app__wrapper');

    await screen.findByRole('button', { name: 'theme-toggler' });
    expect(wrapper).toHaveAttribute('data-theme', 'dark');
  });

  it('falls back to light theme when localStorage contains invalid value', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem(LOCALSTORAGE_THEME_KEY, JSON.stringify('invalid-theme'));

    const { container } = renderWithRouter();
    const wrapper = container.querySelector('.app__wrapper');

    await screen.findByRole('button', { name: 'theme-toggler' });
    expect(wrapper).toHaveAttribute('data-theme', 'light');
    expect(consoleSpy).toHaveBeenCalledWith(
      `Data from localStorage key "${LOCALSTORAGE_THEME_KEY}" does not match expected type.`,
    );
  });
});

describe('ThemeContext', () => {
  it('switches back from dark to light theme', async () => {
    localStorage.setItem(LOCALSTORAGE_THEME_KEY, JSON.stringify('dark'));

    const { container } = renderWithRouter();
    const themeButton = await screen.findByRole('button', { name: 'theme-toggler' });
    const wrapper = container.querySelector('.app__wrapper');

    fireEvent.click(themeButton);

    expect(wrapper).toHaveAttribute('data-theme', 'light');
    expect(localStorage.getItem(LOCALSTORAGE_THEME_KEY)).toBe(JSON.stringify('light'));
  });
});
