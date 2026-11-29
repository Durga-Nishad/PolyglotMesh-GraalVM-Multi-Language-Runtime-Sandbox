import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The frontend talks to the backend using VITE_API_BASE_URL (see .env).
// The backend allows this origin through CORS_ALLOWED_ORIGINS.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
  },
});
