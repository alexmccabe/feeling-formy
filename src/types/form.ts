import type { StandardSchemaV1 } from '@standard-schema/spec';
import type { ComputedRef, DeepReadonly } from 'vue';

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

export type FieldValue<TSchema extends StandardSchemaV1, TName extends FormField<TSchema>> = FormInput<TSchema>[TName];

export type FormStore<TSchema extends StandardSchemaV1 = StandardSchemaV1> = {
  errors: FormErrors;
  getFieldErrors: (name: string) => string[];
  getFieldValue: <TField extends FormField<TSchema>>(name: TField) => FormOutput<TSchema>[TField];
  handleSubmit: (callback?: (values: FormOutput<TSchema>) => void) => (event: Event) => Promise<void>;
  hasChanges: ComputedRef<boolean>;
  isFieldDirty: (name: FormField<TSchema>) => boolean;
  isFieldTouched: (name: FormField<TSchema>) => boolean;
  meta: ComputedRef<FormMeta<TSchema>>;
  reset: () => void;
  resetField: (name: FormField<TSchema>) => void;
  setFieldTouched: (name: FormField<TSchema>, value: boolean) => void;
  setFieldValue: <TName extends FormField<TSchema>>(name: TName, value: FieldValue<TSchema, TName>) => void;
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

export type FieldState<
  TSchema extends StandardSchemaV1,
  TName extends FormField<TSchema>,
  TValue extends FieldValue<TSchema, TName>,
> = {
  attrs: FieldAttrs;
  errors: ComputedRef<string[]>;
  meta: ComputedRef<FieldMeta>;
  setValue: (name: TName, value: FieldValue<TSchema, TName>) => void;
  value: TValue;
};
