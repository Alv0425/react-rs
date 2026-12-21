import test, { expect } from '@playwright/test';

export const mockDataCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: {
    name: 'Earth (C-137)',
    url: 'https://rickandmortyapi.com/api/location/1',
  },
  location: {
    name: 'Citadel of Ricks',
    url: 'https://rickandmortyapi.com/api/location/3',
  },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [
    'https://rickandmortyapi.com/api/episode/1',
    'https://rickandmortyapi.com/api/episode/2',
    'https://rickandmortyapi.com/api/episode/3',
    'https://rickandmortyapi.com/api/episode/40',
    'https://rickandmortyapi.com/api/episode/41',
    'https://rickandmortyapi.com/api/episode/51',
  ],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

const serverResponse = ({ status, data }: { status: number; data: unknown }) => ({
  status,
  contentType: 'application/json',
  json: data,
});

test.describe('404 page', () => {
  test('should show not found page and return to catalog when clicking back to catalog', async ({
    page,
  }) => {
    await page.route('**/api/character?*', async (route) => {
      await route.fulfill(
        serverResponse({
          status: 200,
          data: {
            info: { count: 1, pages: 1, next: null, prev: null },
            results: [mockDataCharacter],
          },
        }),
      );
    });

    await page.goto('/charactfs');
    await expect(page.getByText('ERROR 404')).toBeVisible();
    await page.getByRole('link', { name: '← Back to catalog' }).click();
    const firstCharacter = page.getByText('Rick Sanchez');
    await expect(firstCharacter).toBeVisible();
  });
});
