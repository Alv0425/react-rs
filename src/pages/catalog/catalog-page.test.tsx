import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { ApiInfo, CharacterInfo, CharactersResponse } from '../../types/api-types';
import { CharactersCatalog } from './character-catalog';

const validCharacterInfo: CharacterInfo = {
  id: 1,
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

const validApiInfo: ApiInfo = {
  count: 2,
  pages: 5,
  next: 'string',
  prev: 'string',
};

const mockSuccessResponse: CharactersResponse = {
  info: validApiInfo,
  results: [validCharacterInfo, { ...validCharacterInfo, id: 2, name: 'Morty' }],
  error: '',
  isRateLimited: false,
};

describe('CharactersCatalog', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => await mockSuccessResponse,
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders catalog and pagination', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/characters',
          element: <CharactersCatalog />,
          loader: () => mockSuccessResponse,
        },
      ],
      {
        initialEntries: ['/characters'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByText('Rick')).toBeInTheDocument();
    expect(screen.getByText('Morty')).toBeInTheDocument();
    const pageOneButton = screen.getByRole('button', { name: '1' });
    const pageTwoButton = screen.getByRole('button', { name: '2' });
    const pageLeft = screen.getByRole('button', { name: '<' });
    const pageRight = screen.getByRole('button', { name: '>' });
    expect(pageOneButton).toBeInTheDocument();
    expect(pageTwoButton).toBeInTheDocument();
    expect(pageLeft).toBeInTheDocument();
    expect(pageRight).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/search/iu)).toBeInTheDocument();
  });
});
