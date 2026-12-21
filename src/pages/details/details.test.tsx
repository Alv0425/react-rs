import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { CharacterDetails } from './character-details';
import { characterLoader } from '../../router/details-loader';

const mockCharacter = {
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

describe('CharacterDetails', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => await mockCharacter,
    } as Response);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
  it('loads data from loader', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/details/:id',
          element: <CharacterDetails />,
          loader: characterLoader,
        },
      ],
      {
        initialEntries: ['/details/1'],
      },
    );

    render(<RouterProvider router={router} />);
    const nameElement = await screen.findByText(/Rick/iu);
    expect(nameElement).toBeInTheDocument();
  });
});
describe('CharacterDetails', () => {
  it('displays error message on error', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    const router = createMemoryRouter(
      [
        {
          path: '/details/:id',
          element: <CharacterDetails />,
          loader: characterLoader,
        },
      ],
      {
        initialEntries: ['/details/999'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByText(/Error: 500/iu)).toBeInTheDocument();
  });
});
