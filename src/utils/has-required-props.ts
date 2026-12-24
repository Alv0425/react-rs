export function hasRequiredProps(obj: unknown, props: { [key: string]: string }): boolean {
  if (typeof obj !== 'object' || obj === null) return false;

  for (const [prop, expectedType] of Object.entries(props)) {
    if (!(prop in obj) || typeof Reflect.get(obj, prop) !== expectedType) {
      return false;
    }
  }
  return true;
}
