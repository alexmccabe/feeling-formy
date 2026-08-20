import type { ComponentPublicInstance } from 'vue';

import { createApp } from 'vue';

import './style.css';
import App from './App.vue';

function errorHandler<TInstance extends ComponentPublicInstance | null = null>(
  err: unknown,
  instance: TInstance,
  info: string
) {
  console.error('Error:', err);
  console.error('Component instance:', instance);
  console.error('Info:', info);
}

const app = createApp(App);

app.config.errorHandler = errorHandler;

app.mount('#app');
