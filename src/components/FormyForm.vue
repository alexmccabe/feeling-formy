<script setup lang="ts" generic="TSchema extends StandardSchemaV1">
import type { StandardSchemaV1 } from '@standard-schema/spec';

import { useForm } from '../composables/useForm';

type FormyFormProps = {
  initialValues?: Record<string, unknown>;
  name?: string;
  schema?: TSchema;
  validateOnMount?: boolean;
};

const props = defineProps<FormyFormProps>();

const form = useForm({
  initialValues: props.initialValues,
  schema: props.schema,
});

defineExpose(form);
</script>

<template>
  <pre>{{ form.meta }}</pre>
  <pre>{{ form.errors }}</pre>
  <pre>{{ form.values }}</pre>

  <slot :errors="form.errors" :values="form.values" />
</template>
