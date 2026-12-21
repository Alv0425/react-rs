import { test, expect } from '@playwright/test';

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

test.describe('Catalog page', () => {
  test('should filter results by search query', async ({ page }) => {
    await page.route('**/api/character*', async (route) => {
      const url = new URL(route.request().url());
      const name = url.searchParams.get('name');

      if (name === 'Rick') {
        await route.fulfill(
          serverResponse({
            status: 200,
            data: {
              info: { count: 1, pages: 1, next: null, prev: null },
              results: [mockDataCharacter],
            },
          }),
        );
      } else {
        await route.fulfill(
          serverResponse({
            status: 200,
            data: {
              info: { count: 1, pages: 1, next: null, prev: null },
              results: [{ ...mockDataCharacter, name: 'Morty' }],
            },
          }),
        );
      }
    });

    await page.goto('/characters?page=1');
    const searchInput = page.getByRole('searchbox');
    await searchInput.fill('Rick');
    await searchInput.press('Enter');

    await expect(page).toHaveURL(/.*search=Rick/u);
    await expect(page.getByText('Rick Sanchez')).toBeVisible();
  });
});

test.describe('Catalog page', () => {
  test('should navigate between pages and reflect page in URL', async ({ page }) => {
    await page.route('**/api/character?*', async (route) => {
      const url = new URL(route.request().url());
      const pageParam = url.searchParams.get('page') || '1';

      if (pageParam === '1') {
        await route.fulfill(
          serverResponse({
            status: 200,
            data: {
              info: {
                count: 40,
                pages: 2,
                next: 'https://rickandmortyapi.com/api/character?page=2',
                prev: null,
              },
              results: [mockDataCharacter],
            },
          }),
        );
      } else if (pageParam === '2') {
        await route.fulfill(
          serverResponse({
            status: 200,
            data: {
              info: {
                count: 40,
                pages: 2,
                next: null,
                prev: 'https://rickandmortyapi.com/api/character?page=1',
              },
              results: [{ ...mockDataCharacter, id: 21, name: 'Morty S' }],
            },
          }),
        );
      }
    });

    await page.goto('/characters?page=1');
    await expect(page.getByRole('button', { name: '<' })).toBeDisabled();
    await page.getByRole('button', { name: '2' }).click();
    await expect(page).toHaveURL(/.*page=2/u);
    await expect(page.getByRole('button', { name: '>' })).toBeDisabled();
    await expect(page.getByText('Morty S')).toBeVisible();
  });
});

test.describe('Catalog page', () => {
  test('should open and close character details panel', async ({ page }) => {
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

    await page.goto('/characters?page=1');

    await page.route('**/api/character/1*', async (route) => {
      await route.fulfill(serverResponse({ status: 200, data: mockDataCharacter }));
    });

    await page.getByText('Rick Sanchez').click();
    const details = page.getByTestId('character-details');
    await expect(details).toBeVisible();
    await expect(details).toContainText('Rick Sanchez');
    await expect(page).toHaveURL(/.*\/characters?\/1/u);

    await page.getByRole('link', { name: '✕' }).click();
    await expect(details).toBeHidden();
  });
});
