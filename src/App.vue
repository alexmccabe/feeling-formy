<script setup lang="ts">
import { z } from 'zod';

import { FormyField, FormyForm } from './components';

const validationSchema = z.object({
  username: z.string().nonempty('Username is required').min(2).max(100),
  fullName: z.string().nonempty('Full name is required').min(2).max(100),
});
</script>

<template>
  <FormyForm :initial-values="{ username: 'hello' }" :schema="validationSchema">
    <FormyField v-slot="field" name="username">
      <input v-model="field.value" type="text" v-bind="field.attrs" />
      {{ field.value }}
      {{ field.errors }}
      {{ field.touched }}
    </FormyField>

    <FormyField v-slot="field" name="fullName">
      <input v-model="field.value" type="text" v-bind="field.attrs" />
      {{ field.value }}
      {{ field.errors }}
    </FormyField>

    <button type="submit">Submit</button>
  </FormyForm>
</template>
