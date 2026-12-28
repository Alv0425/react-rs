import { test, expect } from '@playwright/test';

const mockProducts = [
  {
    id: 1,
    title: 'Coastal Mug',
    description: 'Ceramics',
    price: 35.0,
    imgURL: '/images/1.webp',
  },
  {
    id: 2,
    title: 'Sand Bowl',
    description: 'Stoneware',
    price: 20.0,
    imgURL: '/images/2.webp',
  },
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('__playwright_initialized__')) {
      localStorage.clear();
      sessionStorage.setItem('__playwright_initialized__', 'true');
    }
  });

  await page.route('**/products.json', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProducts),
    });
  });
});

test('1. app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Mini shop' })).toBeVisible();
});

test('2. app displays products and cart and loading indicator', async ({ page }) => {
  await page.route('**/products.json', async (route) => {
    await new Promise((resolve) => {
      setTimeout(resolve, 150);
    });
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProducts),
    });
  });

  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Mini shop' })).toBeVisible();
  await expect(page.getByText('Loading...')).toBeVisible();

  const cards = page.getByTestId('product-card');
  await expect(cards.first()).toBeVisible();
  await expect(page.getByText('Loading...')).toBeHidden();
  const cart = page.getByTestId('cart');
  expect(cart).toBeVisible();
});

test('2. add an item to the cart', async ({ page }) => {
  await page.goto('/');
  const cards = page.getByTestId('product-card');
  const mugCard = cards.filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });

  await mugCard.getByRole('button', { name: '+ Add' }).click();
  await expect(page.getByTestId('cart-badge')).toHaveText('1 items');
  await expect(page.getByText('$35.00').last()).toBeVisible();
});

test('3. change product quantity inside cart', async ({ page }) => {
  await page.goto('/');
  const cards = page.getByTestId('product-card');
  const firstCard = cards.filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });
  await firstCard.getByRole('button', { name: '+' }).click();
  const cartItems = page.getByTestId('cart-item');
  const mugCartItem = cartItems.filter({ has: page.getByText('Coastal Mug') });
  await mugCartItem.getByRole('button', { name: '+' }).click();

  await expect(mugCartItem.getByText('2', { exact: true })).toBeVisible();
  await expect(mugCartItem.getByText('$70.00')).toBeVisible();
  await expect(page.locator('div').filter({ hasText: /^Total:\$70\.00$/u })).toBeVisible();
});

test('4. decrease quantity and remove an item from cart', async ({ page }) => {
  await page.goto('/');

  const cards = page.getByTestId('product-card');
  const firstCard = cards.filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });
  await firstCard.getByRole('button', { name: '+' }).click();
  await firstCard.getByRole('button', { name: '+' }).click();
  const cartItems = page.getByTestId('cart-item');
  const mugCartItem = cartItems.filter({ has: page.getByText('Coastal Mug') });
  await expect(mugCartItem.getByText('2', { exact: true })).toBeVisible();

  await mugCartItem.getByRole('button', { name: '-' }).click();
  await mugCartItem.getByRole('button', { name: '-' }).click();

  await expect(mugCartItem).toBeHidden();
  await expect(page.getByText('$0.00').last()).toBeVisible();
  await firstCard.getByRole('button', { name: '+' }).click();
  await mugCartItem.getByRole('button', { name: 'Remove' }).click();
  await expect(mugCartItem).toBeHidden();
  await expect(page.getByText('$0.00').last()).toBeVisible();
});

test('5. clear the cart', async ({ page }) => {
  await page.goto('/');
  const cards = page.getByTestId('product-card');
  const firstCard = cards.filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });
  const secondCard = cards.filter({ has: page.getByRole('heading', { name: 'Sand Bowl' }) });
  await firstCard.getByRole('button', { name: '+ Add' }).click();
  await secondCard.getByRole('button', { name: '+ Add' }).click();
  await expect(page.locator('li')).toHaveCount(2);

  await page.getByRole('button', { name: 'Clear cart' }).click();

  await expect(page.locator('li')).toHaveCount(0);
  await expect(page.getByTestId('cart-badge')).toHaveText('0 items');
});

test('6. cart persists after reload', async ({ page }) => {
  await page.goto('/');
  const cards = page.getByTestId('product-card');
  const firstCard = cards.filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });
  await firstCard.getByRole('button', { name: '+ Add' }).click();

  await expect(page.getByTestId('cart-badge')).toHaveText('1 items');
  await expect(page.getByText('$35.00').last()).toBeVisible();

  await page.reload();
  const mugCartItem = page
    .getByTestId('cart-item')
    .filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });

  await expect(mugCartItem).toBeVisible();
  await expect(mugCartItem.getByText('1', { exact: true })).toBeVisible();
  await expect(page.getByTestId('cart-badge')).toHaveText('1 items');
  await expect(page.getByText('$35.00').last()).toBeVisible();
});

test('7. cart persists after navigation', async ({ page }) => {
  await page.goto('/');
  const cards = page.getByTestId('product-card');
  const firstCard = cards.filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });
  await firstCard.getByRole('button', { name: '+ Add' }).click();

  await expect(page.getByTestId('cart-badge')).toHaveText('1 items');
  await expect(page.getByText('$35.00').last()).toBeVisible();

  const linkAbout = page.getByRole('link', { name: 'ABOUT' });
  await linkAbout.click();
  await expect(page).toHaveURL(/about/u);
  const linkShop = page.getByRole('link', { name: 'SHOP' });
  await linkShop.click();

  const mugCartItem = page
    .getByTestId('cart-item')
    .filter({ has: page.getByRole('heading', { name: 'Coastal Mug' }) });

  await expect(mugCartItem).toBeVisible();
  await expect(mugCartItem.getByText('1', { exact: true })).toBeVisible();
  await expect(page.getByTestId('cart-badge')).toHaveText('1 items');
  await expect(page.getByText('$35.00').last()).toBeVisible();
});
