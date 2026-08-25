<script setup lang="ts" generic="TSchema extends StandardSchemaV1">
import type { StandardSchemaV1 } from '@standard-schema/spec';

import type { FormInitialValues, FormStore } from '../types/form';

import { useForm } from '../composables/useForm';

type FormyFormProps = {
  initialValues?: FormInitialValues<TSchema>;
  name?: string;
  schema?: TSchema;
  validateOnMount?: boolean;
};

type FormyFormSlots = {
  default: (props: FormStore<TSchema>) => unknown;
};

const props = defineProps<FormyFormProps>();

defineSlots<FormyFormSlots>();

const form = useForm<TSchema>({
  initialValues: props.initialValues,
  schema: props.schema,
});

defineExpose(form);

const onSubmit = form.handleSubmit(() => {
  // console.log('success');
});
</script>

<template>
  <form :name @submit="onSubmit">
    <code class="code">
      <pre>{{ form }}</pre>
    </code>

    <slot v-bind="form" />
  </form>
</template>
