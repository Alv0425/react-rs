import test, { expect, Page } from '@playwright/test';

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

const mockApi = async (page: Page) => {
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
};

test.describe('about page', () => {
  test('clicking about nav link should navigate to correct pages', async ({ page }) => {
    await mockApi(page);

    await page.goto('/');
    await expect(page).toHaveURL(/.*page=1/u);
    const aboutLink = page.getByRole('link', { name: 'About' });
    const catalogLink = page.getByRole('link', { name: 'Catalog' });
    await aboutLink.click();
    await expect(page).toHaveURL(/.*\/about/u);
    await expect(page.getByText('About this app')).toBeVisible();
    await catalogLink.click();
    await expect(page).toHaveURL(/.*page=1/u);
  });

  test('link to the author github is present on the page', async ({ page }) => {
    await mockApi(page);
    await page.goto('/');
    const aboutLink = page.getByRole('link', { name: 'About' });
    await aboutLink.click();
    const githubLink = page.getByRole('link', { name: 'My github is there' });
    await expect(githubLink).toBeVisible();
    await expect(githubLink).toHaveAttribute('href', 'https://github.com/Alv0425');
  });
  test('link to the course is present on the page', async ({ page }) => {
    await mockApi(page);
    await page.goto('/');
    const aboutLink = page.getByRole('link', { name: 'About' });
    await aboutLink.click();
    const courseLink = page.getByRole('link', { name: 'Rolling Scopes School' });
    await expect(courseLink).toBeVisible();
    await expect(courseLink).toHaveAttribute('href', 'https://rs.school/courses/reactjs');
  });
});
