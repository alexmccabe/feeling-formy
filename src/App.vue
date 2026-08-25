<script setup lang="ts">
import { z } from 'zod';

import { FormyField, FormyForm } from './components';

const validationSchema = z.object({
  username: z.string().nonempty('Username is required').min(2).max(100),
  fullName: z.string().nonempty('Full name is required').min(2).max(100),
  anotherInput: z.literal(true),
});
</script>

<template>
  <FormyForm v-slot="form" :initial-values="{ username: 'hello' }" :schema="validationSchema">
    <FormyField v-slot="field" :form name="username">
      <input v-model="field.value" type="text" v-bind="field.attrs" />
      {{ field.value }}
      {{ field.errors }}
    </FormyField>

    <FormyField v-slot="field" :form name="fullName">
      <input v-model="field.value" type="text" v-bind="field.attrs" />
      {{ field.value }}
      {{ field.errors }}
    </FormyField>

    <FormyField v-slot="field" :form name="anotherInput">
      <input v-bind="field" v-model="field.value" :true-value="true" type="checkbox" />
      {{ field.errors }}
      value: {{ field.value }}
    </FormyField>

    <button type="submit">Submit</button>
  </FormyForm>
</template>
