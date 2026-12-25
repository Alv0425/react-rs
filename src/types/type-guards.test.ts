import { sanitizeCart } from './type-guards';

describe('sanitizeCart', () => {
  it('pass valid positive integer IDs and quantities and removing invalid entries', () => {
    const dirtyCart = {
      '1': 2,
      '2': 2,
      '0': 1,
      '-5': 1,
      '01': 1,
      fgh: 1,
      '': 1,
      '3': 0,
      '4': -2,
      '5': 1.5,
      '6': Number.NaN,
      '7': Number.POSITIVE_INFINITY,
      '8': 'ryty',
    };

    expect(sanitizeCart(dirtyCart)).toEqual({
      1: 2,
      2: 2,
    });
  });

  it('returns an empty cart object for invalid inputs', () => {
    expect(sanitizeCart(null)).toEqual({});
    expect(sanitizeCart([])).toEqual({});
    expect(sanitizeCart([1, 2])).toEqual({});
    expect(sanitizeCart('invalid')).toEqual({});
    expect(sanitizeCart(42)).toEqual({});
  });
});
