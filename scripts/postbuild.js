import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

if (fs.existsSync(distDir)) {
  const indexHtmlPath = path.join(distDir, 'index.html');
  
  if (fs.existsSync(indexHtmlPath)) {
    const indexContent = fs.readFileSync(indexHtmlPath, 'utf-8');

    // 1. Copy index.html to 404.html for SPA static fallbacks
    fs.writeFileSync(path.join(distDir, '404.html'), indexContent);

    // 2. Create static directories for each route with index.html fallback
    const routes = ['privacy', 'terms', 'cars', 'about', 'services', 'app', 'contact'];

    routes.forEach((route) => {
      const routeDir = path.join(distDir, route);
      if (!fs.existsSync(routeDir)) {
        fs.mkdirSync(routeDir, { recursive: true });
      }
      fs.writeFileSync(path.join(routeDir, 'index.html'), indexContent);
    });

    console.log('✓ Successfully created 404.html and static route fallbacks for SPA deployment.');
  }
}
