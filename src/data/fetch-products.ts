import type { IErrorResponse, ProductsDict } from '../types/state-types';
import { isProductsArray } from '../types/type-guards';

export const fetchProducts = async (): Promise<ProductsDict | IErrorResponse> => {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}products.json`);
    if (!response.ok) {
      return { error: `Failed to fetch. Error status: ${response.status}` };
    }
    const data: unknown = await response.json();

    if (!isProductsArray(data)) return { error: 'Error: Invalid response' };

    const productsMap: ProductsDict = {};
    for (const item of data) {
      productsMap[item.id] = item;
    }
    return productsMap;
  } catch {
    return { error: 'Failed to fetch' };
  }
};
