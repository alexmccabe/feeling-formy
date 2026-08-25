<script setup lang="ts" generic="TSchema extends StandardSchemaV1, TName extends FormField<TSchema>">
import type { StandardSchemaV1 } from '@standard-schema/spec';

import type { FormField } from '../composables/useForm';

import { useField } from '../composables/useField';

type FormyFieldProps = {
  name: TName;
};

const props = defineProps<FormyFieldProps>();

const field = useField<TSchema, TName>(props.name);
</script>

<template>
  <div>
    <slot v-bind="field" />
  </div>
</template>
