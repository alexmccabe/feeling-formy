export function omit<TInput extends Record<string, unknown>, TKey extends keyof TInput>(
  input: TInput,
  keys: TKey
): Omit<TInput, TKey>;
export function omit<TInput extends Record<string, unknown>, TKeys extends (keyof TInput)[]>(
  input: TInput,
  keys: TKeys
): Omit<TInput, TKeys[number]> {
  const clonedInput = structuredClone(input);
  const normalisedKeys = Array.isArray(keys) ? keys : [keys];

  normalisedKeys.forEach((key) => delete clonedInput[key]);

  return clonedInput;
}
