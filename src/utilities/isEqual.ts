export function isEqual(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true;

  const isComparableObject = typeof left === 'object' && typeof right === 'object' && left !== null && right !== null;

  if (!isComparableObject) return false;

  const leftKeys = Object.keys(left as Record<string, unknown>);
  const rightKeys = Object.keys(right as Record<string, unknown>);

  if (leftKeys.length !== rightKeys.length) return false;

  return leftKeys.every((key) => {
    return isEqual((left as Record<string, unknown>)[key], (right as Record<string, unknown>)[key]);
  });
}
