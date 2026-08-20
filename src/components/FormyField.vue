<script setup lang="ts">
import { useField } from '../composables/useField';

type FormyFieldProps = {
  name: string;
};

const props = defineProps<FormyFieldProps>();

const { value, ...field } = useField(props.name);

console.log({ field });
</script>

<template>
  <div>
    <slot v-bind="field" :value />
  </div>
</template>
