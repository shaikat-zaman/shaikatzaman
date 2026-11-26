import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const root = createRoot(document.getElementById('root'));
const isAdminRoute = window.location.pathname.replace(/\/$/, '') === '/admin';
document.title = isAdminRoute ? 'Admin Dashboard | Shaikat Zaman Shipon' : document.title;

if (isAdminRoute) {
  import('./AdminApp.jsx').then(({ default: AdminApp }) => {
    root.render(createElement(AdminApp));
  });
} else {
  import('./App.jsx').then(({ default: App }) => {
    root.render(createElement(App));
  });
}
