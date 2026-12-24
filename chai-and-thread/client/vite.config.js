import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  // Keep the production bundle usable from dist/index.html as well as a web server.
  // Without this, Chrome resolves /assets/* to the drive root when the file is opened directly.
  base: './',
});
