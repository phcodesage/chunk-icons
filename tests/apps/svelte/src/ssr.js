import { render as r } from 'svelte/server';
import App from './App.svelte';
export const render = () => r(App).body;
