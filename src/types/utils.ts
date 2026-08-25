export type DeepPartial<TInput> = TInput extends object
  ? {
      [TKey in keyof TInput]?: DeepPartial<TInput[TKey]>;
    }
  : TInput;
