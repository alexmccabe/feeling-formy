import type { InjectionKey } from 'vue';

import { hasInjectionContext, inject } from 'vue';

export function useRequiredInject<TSymbol>(symbol: InjectionKey<TSymbol>) {
  if (!hasInjectionContext()) {
    throw new Error('useRequiredInject must be called within a setup function.');
  }

  const injectedContext = inject(symbol);

  if (!injectedContext) {
    throw new Error(`Required injection not found for symbol: ${symbol.toString()}.`);
  }

  return injectedContext;
}

export function useOptionalInject<TSymbol>(symbol: InjectionKey<TSymbol>, defaultValue?: Partial<TSymbol>) {
  if (!hasInjectionContext()) {
    throw new Error('useOptionalInject must be called within a setup function.');
  }

  const injectedContext = inject(symbol, defaultValue);

  return injectedContext;
}
