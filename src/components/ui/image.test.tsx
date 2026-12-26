import { fireEvent, render, screen } from '@testing-library/react';
import { mockProducts } from '../../mocks';
import { ProductImage } from './product-image';

const mockProduct = mockProducts[0];

vi.mock('./image.module.css', () => ({
  default: {
    image__loading: 'image__loading',
    image__spinner: 'image__spinner',
    image__error: 'image__error',
    hidden: 'hidden',
  },
}));

describe('ProductImage', () => {
  it('shows loading placeholder initially', () => {
    const { container } = render(<ProductImage product={mockProduct} className="custom-class" />);

    expect(container.firstChild).toHaveClass('custom-class');

    const image = screen.getByRole('img', { name: mockProduct.title, hidden: true });
    expect(image).toHaveAttribute('src', mockProduct.imgURL);
    expect(image).toHaveClass('hidden');
  });

  it('removes spinner and shows image on successful load', () => {
    render(<ProductImage product={mockProduct} className="avatar" />);

    const image = screen.getByRole('img', { name: mockProduct.title, hidden: true });

    fireEvent.load(image);
    const loadedImage = screen.getByRole('img', { name: mockProduct.title });
    expect(loadedImage).not.toHaveClass('hidden');

    const spinner = document.querySelector('.image__spinner');
    expect(spinner).not.toBeInTheDocument();
  });

  it('renders error placeholder onError', () => {
    const { container } = render(<ProductImage product={mockProduct} className="sgfg" />);

    const image = screen.getByRole('img', { name: mockProduct.title, hidden: true });
    fireEvent.error(image);

    expect(screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();

    const errorBlock = container.querySelector('.image__error');
    expect(errorBlock).toBeInTheDocument();
  });
});
