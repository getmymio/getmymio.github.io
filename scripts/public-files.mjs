import { fileURLToPath } from 'node:url';

export const project = fileURLToPath(new URL('../', import.meta.url));
export const publicFiles = ['index.html', 'styles.css', 'site.js', 'assets'];
