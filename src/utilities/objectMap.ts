type Input = Record<string, unknown>;

type Callback<TInput extends Input, TResult> = <Key extends keyof TInput>(
  value: TInput[Key],
  key: Key,
  index: number
) => TResult;

type ObjectMapReturn<TInput extends Input, TResult> = Record<keyof TInput, TResult>;

export function objectMap<TInput extends Input, TResult>(
  input: TInput,
  callback: Callback<TInput, TResult>
): ObjectMapReturn<TInput, TResult> {
  const entries = Object.entries(input);

  const mappedEntries = entries.map(([key, value], index) => {
    const callbackValue = value as TInput[keyof TInput];
    const callbackKey = key as keyof TInput;

    return [key, callback(callbackValue, callbackKey, index)];
  });

  return Object.fromEntries(mappedEntries) as Record<keyof TInput, TResult>;
}
