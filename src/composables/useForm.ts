import type { StandardSchemaV1 } from '@standard-schema/spec';
import type { ComputedRef, DeepReadonly, InjectionKey, MaybeRef } from 'vue';

import { computed, provide, reactive, readonly, ref, toRaw, toValue } from 'vue';

import { isEqual } from '../utilities/isEqual';

export type FormErrors = Partial<Record<string, string[]>>;
export type FormValues = Record<string, unknown>;

export type FormMeta = {
  dirty: boolean;
  initialValues: DeepReadonly<FormValues>;
  pending: boolean;
  touched: boolean;
  valid: boolean;
};

export type FormStore = {
  errors: DeepReadonly<FormErrors>;
  getFieldValue: (name: string) => unknown;
  hasChanges: ComputedRef<boolean>;
  isFieldDirty: (name: string) => boolean;
  isFieldTouched: (name: string) => boolean;
  meta: ComputedRef<FormMeta>;
  setFieldTouched: (name: string, value: boolean) => void;
  setFieldValue: (name: string, value: unknown) => void;
  values: DeepReadonly<FormValues>;
};

export type UseFormOptions<TSchema extends StandardSchemaV1 = StandardSchemaV1> = {
  initialValues?: MaybeRef<Partial<StandardSchemaV1.InferInput<TSchema>> & FormValues>;
  schema?: TSchema;
};

export const FormStoreSymbol: InjectionKey<FormStore> = Symbol.for('Formy:FormStore');

export function useForm<TSchema extends StandardSchemaV1>(options: UseFormOptions<TSchema> = {}): FormStore {
  const initialValues = structuredClone(toRaw(options.initialValues) ?? {});

  const values = ref<FormValues>(structuredClone(initialValues));
  const hasChanges = computed(() => !isEqual(values.value, initialValues));
  const hasValidated = ref(false);
  const errors = ref<FormErrors>({});

  const touchedFields = reactive(new Set<string>());
  const dirtyFields = reactive(new Set<string>());

  const meta = computed(() => {
    return {
      dirty: dirtyFields.size > 0,
      initialValues: readonly(initialValues),
      pending: !hasValidated.value,
      touched: touchedFields.size > 0,
      valid: Object.keys(errors.value).length === 0,
    } satisfies FormMeta;
  });

  function getFieldValue(name: string) {
    const rawValues = toValue(values);

    return rawValues[name];
  }

  function setFieldValue(name: string, value: unknown) {
    values.value[name] = value;

    dirtyFields.add(name);
  }

  function setFieldTouched(name: string, value: boolean) {
    if (value) {
      touchedFields.add(name);

      return;
    }

    touchedFields.delete(name);
  }

  function isFieldTouched(name: string) {
    return touchedFields.has(name);
  }

  function isFieldDirty(name: string) {
    return dirtyFields.has(name);
  }

  const store = {
    errors: readonly(errors.value),
    hasChanges,
    meta,
    values: readonly(values.value),

    getFieldValue,
    isFieldDirty,
    isFieldTouched,
    setFieldValue,
    setFieldTouched,
  } satisfies FormStore;

  provide(FormStoreSymbol, store);

  return store;
}
