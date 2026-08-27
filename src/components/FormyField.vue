<script setup lang="ts" generic="TSchema extends StandardSchemaV1, TName extends FormField<TSchema>">
import type { StandardSchemaV1 } from '@standard-schema/spec';

import type { FieldState, FieldValue, FormField, FormStore } from '../types/form';

import { useField } from '../composables/useField';

type FormyFieldProps = {
  form: FormStore<TSchema>;
  name: TName;
};

type FormyFieldSlots = {
  default: (props: FieldState<TSchema, TName, FieldValue<TSchema, TName>>) => void;
};

const props = defineProps<FormyFieldProps>();
const field = useField<TSchema, TName>(props.form, props.name);

defineSlots<FormyFieldSlots>();
defineOptions({ inheritAttrs: false });
</script>

<template>
  <slot v-bind="field" />
</template>
