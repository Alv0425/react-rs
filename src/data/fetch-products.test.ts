import { mockDict, mockProducts } from '../mocks';
import { isProductsArray } from '../types/type-guards';
import { fetchProducts } from './fetch-products';

vi.mock('../types/type-guards', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../types/type-guards')>();
  return {
    ...actual,
    isProductsArray: vi.fn(),
  };
});

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it('fetches products and maps them by id when response is valid', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: vi.fn().mockResolvedValue(mockProducts),
  });

  vi.mocked(isProductsArray).mockReturnValue(true);

  const result = await fetchProducts();

  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock).toHaveBeenCalledWith('/products.json');
  expect(result).toEqual(mockDict);
});

it('returns an empty object when the valid response array is empty', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: vi.fn().mockResolvedValue([]),
  });

  vi.mocked(isProductsArray).mockReturnValue(true);

  const result = await fetchProducts();

  expect(result).toEqual({});
});

it('returns an error object with status code when response.ok is false', async () => {
  fetchMock.mockResolvedValue({
    ok: false,
    status: 404,
  });

  const result = await fetchProducts();

  expect(result).toEqual({
    error: 'Failed to fetch. Error status: 404',
  });
});

it('returns an invalid response error when type guard fails', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: vi.fn().mockResolvedValue({ dfg: ';op[o' }),
  });

  vi.mocked(isProductsArray).mockReturnValue(false);

  const result = await fetchProducts();

  expect(result).toEqual({
    error: 'Error: Invalid response',
  });
});

it('returns fetch error object when fetch rejects (network failure)', async () => {
  fetchMock.mockRejectedValue(new Error('Network error'));

  const result = await fetchProducts();

  expect(result).toEqual({
    error: 'Failed to fetch',
  });
});

it('returns fetch error object when response.json() throws', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: vi.fn().mockRejectedValue(new SyntaxError('Unexpected token')),
  });

  const result = await fetchProducts();

  expect(result).toEqual({
    error: 'Failed to fetch',
  });
});
