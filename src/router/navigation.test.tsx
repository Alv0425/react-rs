import { renderWithRouter } from '../utils/test-utils';
import { fireEvent, screen } from '@testing-library/react';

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

vi.mock('../../main.css', () => ({}));
vi.mock('../components/header/header.module.css', () => cssModuleMock());
vi.mock('../components/catalog/catalog.module.css', () => cssModuleMock());
vi.mock('../components/cart/cart.module.css', () => cssModuleMock());

describe('Navigation', () => {
  it('renders About page when navigating to "/react-rs/state-management/about"', async () => {
    renderWithRouter(['/react-rs/state-management/about']);

    expect(await screen.findByRole('heading', { name: /About/iu })).toBeInTheDocument();
  });

  it('navigates between Shop and About via links', async () => {
    renderWithRouter(['/react-rs/state-management/']);

    const aboutLink = await screen.findByRole('link', { name: /ABOUT/iu });
    fireEvent.click(aboutLink);

    expect(await screen.findByRole('heading', { name: /About/iu })).toBeInTheDocument();

    const homeLink = screen.getByRole('link', { name: /SHOP/iu });
    fireEvent.click(homeLink);

    expect(await screen.findByRole('heading', { name: /Mini shop/iu })).toBeInTheDocument();
  });

  it('renders NotFound page on unknown route', async () => {
    renderWithRouter(['/unknown-page']);

    expect(await screen.findByText(/Not found/iu)).toBeInTheDocument();
  });
});
