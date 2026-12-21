import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CharacterImage } from './character-image';
import type { CharacterInfo } from '../../types/api-types';

const mockCharacter: CharacterInfo = {
  id: 45,
  name: 'Rick',
  status: 'Alive',
  species: 'string',
  type: 'string',
  gender: 'Genderless',
  image: 'string',
  origin: { name: 'string', url: 'string' },
  location: {
    name: 'string',
    url: 'string',
  },
  episode: ['string'],
  url: 'string',
  created: 'string',
};

vi.mock('./image.module.css', () => ({
  default: {
    image__loading: 'image__loading',
    image__spinner: 'image__spinner',
    image__error: 'image__error',
    hidden: 'hidden',
  },
}));

describe('CharacterImage', () => {
  it('shows loading placeholder initially', () => {
    const { container } = render(
      <CharacterImage character={mockCharacter} className="custom-class" />,
    );

    expect(container.firstChild).toHaveClass('custom-class');

    const image = screen.getByRole('img', { name: 'Rick', hidden: true });
    expect(image).toHaveAttribute('src', mockCharacter.image);
    expect(image).toHaveAttribute('crossOrigin', 'anonymous');
    expect(image).toHaveClass('hidden');
  });

  it('removes spinner and shows image on successful load', () => {
    render(<CharacterImage character={mockCharacter} className="avatar" />);

    const image = screen.getByRole('img', { name: mockCharacter.name, hidden: true });

    fireEvent.load(image);
    const loadedImage = screen.getByRole('img', { name: mockCharacter.name });
    expect(loadedImage).not.toHaveClass('hidden');

    const spinner = document.querySelector('.image__spinner');
    expect(spinner).not.toBeInTheDocument();
  });

  it('renders error placeholder onError', () => {
    const { container } = render(<CharacterImage character={mockCharacter} className="avatar" />);

    const image = screen.getByRole('img', { name: mockCharacter.name, hidden: true });
    fireEvent.error(image);

    expect(screen.queryByRole('img', { hidden: true })).not.toBeInTheDocument();

    const errorBlock = container.querySelector('.image__error');
    expect(errorBlock).toBeInTheDocument();
  });
});
