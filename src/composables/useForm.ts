import type { StandardSchemaV1 } from '@standard-schema/spec';
import type { InjectionKey } from 'vue';

import { computed, provide, reactive, readonly, ref, toRaw, toValue } from 'vue';

import type {
  FieldValue,
  FormErrors,
  FormField,
  FormInitialValues,
  FormMeta,
  FormOutput,
  FormStore,
  UseFormOptions,
} from '../types/form';

export type {
  FormErrors,
  FormField,
  FormInitialValues,
  FormInput,
  FormMeta,
  FormOutput,
  FormStore,
  FormValues,
  UseFormOptions,
  ValidationEvent,
} from '../types/form';

import { isEqual } from '../utilities/isEqual';
import { omit } from '../utilities/omit';

/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
export const FormStoreSymbol = Symbol.for('Formy:FormStore') as InjectionKey<FormStore<any>>;

function toDotPath(segments: (number | string)[]) {
  return segments.reduce<string>((path, segment, index) => {
    if (typeof segment === 'number') return `${path}[${segment}]`;
    if (index === 0) return segment;

    return `${path}.${segment}`;
  }, '');
}

function issuePathToKey(path: StandardSchemaV1.Issue['path']) {
  const segments = (path ?? []).map((segment) => {
    return typeof segment === 'object' ? segment.key : segment;
  });

  return toDotPath(segments as (number | string)[]);
}

function groupIssuesByPath(issues: ReadonlyArray<StandardSchemaV1.Issue>) {
  return issues.reduce<FormErrors>((accumulator, issue) => {
    const key = issuePathToKey(issue.path);
    const existing = accumulator[key] ?? [];

    accumulator[key] = [...existing, issue.message];

    return accumulator;
  }, {});
}

export function useForm<TSchema extends StandardSchemaV1 = StandardSchemaV1>(
  options: UseFormOptions<TSchema> = {}
): FormStore<TSchema> {
  const opts = {
    initialValues: undefined,
    revalidateOn: 'submit',
    validateOn: 'submit',
    ...options,
  } satisfies UseFormOptions<TSchema>;

  const initialValues = structuredClone(toRaw(opts.initialValues) ?? ({} as FormInitialValues<TSchema>));

  const values = ref<FormOutput<TSchema>>(structuredClone(toRaw(opts.initialValues) ?? {}));

  const hasChanges = computed(() => !isEqual(values.value, initialValues));
  const errors = ref<FormErrors>({});
  const submitCount = ref(0);

  const touchedFields = reactive(new Set<string>());
  const dirtyFields = reactive(new Set<string>());

  const meta = computed(() => {
    return {
      dirty: dirtyFields.size > 0,
      initialValues,
      submitCount: submitCount.value,
      touched: touchedFields.size > 0,
      valid: Object.keys(errors.value).length === 0,
    } satisfies FormMeta<TSchema>;
  });

  function getFieldErrors(name: string) {
    return errors.value[name] ?? [];
  }

  function getFieldValue(name: FormField<TSchema>) {
    const rawValues = toValue(values);

    return rawValues[name];
  }

  function handleSubmit(callback?: (values: FormOutput<TSchema>) => void) {
    return async (event: Event) => {
      if (event instanceof Event) {
        event.preventDefault();
        event.stopPropagation();
      }

      submitCount.value = submitCount.value + 1;
      Object.keys(values).forEach((key) => setFieldTouched(key as FormField<TSchema>, true));

      const { valid } = await validate();

      if (valid) {
        callback?.({
          hasChanges,
          meta,
          values: readonly(values.value),
        });
      }
    };
  }

  function setFieldValue<TName extends FormField<TSchema>>(name: TName, value: FieldValue<TSchema, TName>) {
    values.value[name] = value;

    dirtyFields.add(name);
  }

  function setFieldTouched(name: FormField<TSchema>, value: boolean) {
    if (value) {
      touchedFields.add(name);

      return;
    }

    touchedFields.delete(name);
  }

  function isFieldTouched(name: FormField<TSchema>) {
    return touchedFields.has(name);
  }

  function isFieldDirty(name: FormField<TSchema>) {
    return dirtyFields.has(name);
  }

  function reset() {
    errors.value = {};
    submitCount.value = 0;
    values.value = initialValues;
    dirtyFields.clear();
    touchedFields.clear();
  }

  function resetField(name: FormField<TSchema>) {
    errors.value = omit(errors.value, name);
    setFieldValue(name, initialValues[name]);
    dirtyFields.delete(name);
    touchedFields.delete(name);
  }

  // function shouldValidate() {}

  async function validate() {
    const resolvedValues = structuredClone(toRaw(values.value));

    if (!options.schema) {
      errors.value = {};

      return { errors: {}, valid: true };
    }

    const result = await options.schema['~standard'].validate(resolvedValues);
    const groupedErrors = result.issues ? groupIssuesByPath(result.issues) : {};

    errors.value = groupedErrors;

    return { errors: groupedErrors, valid: !result.issues };
  }

  const store: FormStore<TSchema> = {
    hasChanges,
    meta,

    get errors() {
      return errors.value;
    },

    get values() {
      return values.value;
    },

    getFieldErrors,
    getFieldValue,
    handleSubmit,
    isFieldDirty,
    isFieldTouched,
    reset,
    resetField,
    setFieldValue,
    setFieldTouched,
    validate,
  };

  provide(FormStoreSymbol, store);

  return store;
}
