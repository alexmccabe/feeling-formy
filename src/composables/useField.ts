import type { StandardSchemaV1 } from '@standard-schema/spec';
import type { ComputedRef } from 'vue';

import { computed } from 'vue';

import type { FormField, FormStore } from './useForm';

import { FormStoreSymbol } from './useForm';
import { useRequiredInject } from './useInject';

export type FieldMeta = {
  dirty: boolean;
  initialValue?: unknown;
  touched: boolean;
  valid: boolean;
};

export type FieldAttrs = {
  name: string;
  onBlur: () => void;
  onChange: (event: unknown) => void;
};

export type FieldState<TValue> = {
  attrs: FieldAttrs;
  errors: ComputedRef<string[]>;
  meta: ComputedRef<FieldMeta>;
  setValue: (name: string, value: unknown) => void;
  value: TValue;
};

export function useField<TSchema extends StandardSchemaV1, TName extends FormField<TSchema>>(
  name: TName
): FieldState<StandardSchemaV1.InferOutput<TSchema>[TName] | undefined> {
  const store = useRequiredInject<FormStore<TSchema>>(FormStoreSymbol);

  const errors = computed(() => {
    return store.getFieldErrors(name);
  });

  const meta = computed<FieldMeta>(() => {
    const initialValue = store.meta.value.initialValues[name];
    const isDirty = store.isFieldDirty(name);
    const isTouched = store.isFieldTouched(name);

    return {
      initialValue,
      dirty: isDirty,
      touched: isTouched,
      valid: errors.value.length === 0,
    };
  });

  const attrs = {
    name,
    onBlur: handleBlur,
    onChange: handleChange,
  };

  async function handleBlur() {
    store.setFieldTouched(name, true);
    await store.validate();
  }

  async function handleChange() {
    await store.validate();
  }

  return {
    attrs,
    errors,
    meta,
    setValue: store.setFieldValue,

    get value() {
      return store.getFieldValue(name);
    },
    set value(value: unknown) {
      store.setFieldValue(name, value);
    },
  };
}
