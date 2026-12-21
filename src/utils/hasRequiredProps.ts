/**
 * Checks if unknown value is an object containing all specified
 * properties
 *
 * @param obj the value (object) to check
 * @param props object of properties with expected `typeof` strings
 *
 * @example
 * hasRequiredProps({ id: 1, name: 'AAA' }, { id: 'number', name: 'string' }); // true
 */
export function hasRequiredProps(obj: unknown, props: { [key: string]: string }): boolean {
  if (typeof obj !== 'object' || obj === null) return false;

  for (const [prop, expectedType] of Object.entries(props)) {
    if (!(prop in obj) || typeof Reflect.get(obj, prop) !== expectedType) {
      return false;
    }
  }
  return true;
}
