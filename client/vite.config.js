import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const serviceWorkerAssetManifest = {
  name: 'service-worker-asset-manifest',
  generateBundle(_outputOptions, bundle) {
    const assetUrls = Object.keys(bundle).map((fileName) =>
      fileName.startsWith('assets/') ? `/${fileName}` : `/assets/${fileName}`
    );
    this.emitFile({
      type: 'asset',
      fileName: 'sw-assets.json',
      source: JSON.stringify(assetUrls),
    });
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    serviceWorkerAssetManifest,
  ],
})
