import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.js';
export const render = () => renderToString(h(App));
