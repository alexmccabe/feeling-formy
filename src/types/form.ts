import type { StandardSchemaV1 } from '@standard-schema/spec';
import type { ComputedRef, DeepReadonly, Ref } from 'vue';

import type { DeepPartial } from './utils';

export type FormErrors = Partial<Record<string, string[]>>;
export type FormValues = Record<string, unknown>;

export type FormInput<TSchema extends StandardSchemaV1 = StandardSchemaV1> = StandardSchemaV1.InferInput<TSchema>;
export type FormOutput<TSchema extends StandardSchemaV1 = StandardSchemaV1> = StandardSchemaV1.InferOutput<TSchema>;
export type FormInitialValues<TSchema extends StandardSchemaV1 = StandardSchemaV1> = DeepPartial<FormInput<TSchema>>;

export type FormField<TSchema extends StandardSchemaV1 = StandardSchemaV1> = keyof FormInput<TSchema> & string;

export type FormMeta<TSchema extends StandardSchemaV1 = StandardSchemaV1> = {
  dirty: boolean;
  initialValues: FormInitialValues<TSchema>;
  submitCount: number;
  touched: boolean;
  valid: boolean;
};

export type ValidationEvent = 'blur' | 'input' | 'never' | 'submit';

export type UseFormOptions<TSchema extends StandardSchemaV1 = StandardSchemaV1> = {
  initialValues?: FormInitialValues<TSchema>;
  revalidateOn?: ValidationEvent;
  schema?: TSchema;
  validateOn?: ValidationEvent;
};

export type FormStore<TSchema extends StandardSchemaV1 = StandardSchemaV1> = {
  errors: DeepReadonly<Ref<FormErrors>>;
  getFieldErrors: (name: string) => string[];
  getFieldValue: <TField extends FormField<TSchema>>(name: TField) => FormOutput<TSchema>[TField];
  handleSubmit: (callback?: (values: FormOutput<TSchema>) => void) => (event: Event) => Promise<void>;
  hasChanges: ComputedRef<boolean>;
  isFieldDirty: (name: string) => boolean;
  isFieldTouched: (name: string) => boolean;
  meta: ComputedRef<FormMeta<TSchema>>;
  setFieldTouched: (name: string, value: boolean) => void;
  setFieldValue: (name: string, value: unknown) => void;
  validate: () => Promise<{ errors: FormErrors; valid: boolean }>;
  values: DeepReadonly<FormInput<TSchema>>;
};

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

export type FieldValue<TSchema extends StandardSchemaV1, TName extends FormField<TSchema>> = FormInput<TSchema>[TName];

export type FieldState<TValue> = {
  attrs: FieldAttrs;
  errors: ComputedRef<string[]>;
  meta: ComputedRef<FieldMeta>;
  setValue: (name: string, value: unknown) => void;
  value: TValue;
};
