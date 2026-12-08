import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import seoData from './src/data/seo.json';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function staticRouteShellsPlugin(): Plugin {
  return {
    name: 'rfs-static-route-shells',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

      // Write GitHub Pages / static fallback 404.html
      const notFoundHtml = templateHtml
        .replace(
          /<title>[\s\S]*?<\/title>/,
          '<title>Page Not Found (404) | Reliable Fire Services</title>',
        )
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
          '<meta name="description" content="The requested page could not be found on Reliable Fire Services. Return to Home or Services." />',
        );
      fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

      for (const route of seoData.routes) {
        const canonical = `${seoData.siteUrl}${route.path}`;
        const html = templateHtml
          .replace(
            /<title>[\s\S]*?<\/title>/,
            `<title>${escapeHtml(route.title)}</title>`,
          )
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${escapeHtml(route.description)}" />`,
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
          );

        if (route.path === '/') {
          fs.writeFileSync(indexHtmlPath, html, 'utf-8');
        } else {
          const cleanDir = route.path.replace(/^\/+|\/+$/g, '');
          const targetDir = path.join(distDir, cleanDir);
          fs.mkdirSync(targetDir, { recursive: true });
          fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRouteShellsPlugin()],
  build: {
    modulePreload: {
      resolveDependencies(_filename, deps) {
        return deps.filter(
          (dep) => !dep.includes('three-vendor') && !dep.includes('ExtinguisherScene'),
        );
      },
    },
    chunkSizeWarningLimit: 1250,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/three') ||
            id.includes('node_modules/@react-three')
          ) {
            return 'three-vendor';
          }
          if (id.includes('node_modules/react-router')) {
            return 'router-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
