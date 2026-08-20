import type { ComputedRef } from 'vue';

import { computed } from 'vue';

import { FormStoreSymbol } from './useForm';
import { useRequiredInject } from './useInject';

export type FieldMeta = {
  dirty: boolean;
  initialValue?: unknown;
  touched: boolean;
  valid: boolean;
};

export type FieldState = {
  handleBlur: () => void;
  handleChange: (event: unknown) => void;
  meta: ComputedRef<FieldMeta>;
  setValue: (name: string, value: unknown) => void;
  value: unknown;
};

function valueFromEvent(event: unknown): unknown {
  if (event instanceof Event) {
    const target = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

    if (target.type === 'checkbox') {
      return target.checked;
    }

    return target.value;
  }

  return event;
}

export function useField(name: string): FieldState {
  const store = useRequiredInject(FormStoreSymbol);

  const modelValue = computed({
    get: () => store.getFieldValue(name),
    set: (value) => store.setFieldValue(name, value),
  });

  const meta = computed<FieldMeta>(() => {
    const initialValue = store.meta.value.initialValues[name];
    const isDirty = store.isFieldDirty(name);
    const isTouched = store.isFieldTouched(name);

    return {
      initialValue,
      dirty: isDirty,
      touched: isTouched,
      valid: Object.keys(store.errors.value ?? {}).includes(name) === false,
    };
  });

  function handleBlur() {
    store.setFieldTouched(name, true);
  }

  function handleChange(event: unknown) {
    store.setFieldValue(name, valueFromEvent(event));
  }

  return {
    meta,
    setValue: store.setFieldValue,
    handleChange,
    handleBlur,
    value: modelValue,
  };
}
