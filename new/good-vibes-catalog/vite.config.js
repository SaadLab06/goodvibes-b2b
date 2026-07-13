import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset URLs relative so it runs from any path/subfolder.
export default defineConfig({ base: './', plugins: [react()] });
