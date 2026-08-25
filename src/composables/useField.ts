import type { StandardSchemaV1 } from '@standard-schema/spec';

import { computed } from 'vue';

import type { FieldMeta, FieldValue, FormField, FormStore } from '../types/form';

export type { FieldAttrs, FieldMeta, FieldState, FieldValue } from '../types/form';

export function useField<TSchema extends StandardSchemaV1, TName extends FormField<TSchema>>(
  form: FormStore<TSchema>,
  name: TName
) {
  const errors = computed(() => {
    return form.getFieldErrors(name);
  });

  const meta = computed<FieldMeta>(() => {
    const initialValue = form.meta.value.initialValues[name];
    const isDirty = form.isFieldDirty(name);
    const isTouched = form.isFieldTouched(name);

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
    form.setFieldTouched(name, true);
    await form.validate();
  }

  async function handleChange() {
    console.log('change');

    await form.validate();
  }

  return {
    attrs,
    errors,
    meta,
    setValue: form.setFieldValue,

    get value(): FieldValue<TSchema, TName> {
      return form.getFieldValue(name);
    },
    set value(value: FieldValue<TSchema, TName>) {
      form.setFieldValue(name, value);
    },
  };
}
