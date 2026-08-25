<script setup lang="ts" generic="TSchema extends StandardSchemaV1">
import type { StandardSchemaV1 } from '@standard-schema/spec';
import type { DeepReadonly } from 'vue';

import type { DeepPartial } from '../types/utils';

import { useForm } from '../composables/useForm';

type FormyFormProps = {
  initialValues?: DeepReadonly<DeepPartial<StandardSchemaV1.InferInput<TSchema>>>;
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

const onSubmit = form.handleSubmit(() => {
  console.log('success');
});
</script>

<template>
  <form :name @submit="onSubmit">
    <code class="code">
      <pre>{{ form }}</pre>
    </code>

    <slot :errors="form.errors" :values="form.values" />
  </form>
</template>
