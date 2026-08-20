<script setup lang="ts">
import { FormyField, FormyForm } from './components';
</script>

<template>
  <FormyForm :initial-values="{ username: 'hello' }">
    <FormyField name="username">
      <template #default="{ value, handleChange, handleBlur }">
        <input type="text" :value @blur="handleBlur" @input="handleChange" />
      </template>
    </FormyField>
  </FormyForm>
</template>
