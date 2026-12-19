import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const distAssets = path.join(distDir, 'assets');
const outPublicDir = path.join(root, 'public', 'downloads');
const outDistDir = path.join(distDir, 'downloads');

if (!fs.existsSync(distDir)) {
  throw new Error('dist directory not found. Run npm run build first.');
}

const htmlRaw = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const assetFiles = fs.readdirSync(distAssets);
const cssFile = assetFiles.find((f) => f.endsWith('.css'));
const jsFile = assetFiles.find((f) => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error('Built CSS or JS bundle not found in dist/assets');
}

const cssContent = fs.readFileSync(path.join(distAssets, cssFile), 'utf8');
let jsContent = fs.readFileSync(path.join(distAssets, jsFile), 'utf8');

// Embed all 6 verified brand & product images as Base64 data URIs
const imageMap = [
  {
    urlPath: '/assets/aistudio/photo_1_2026-12-19_13-51-26_6c0d0788.jpg',
    filePath: path.join(root, 'public/assets/aistudio/photo_1_2026-12-19_13-51-26_6c0d0788.jpg'),
  },
  {
    urlPath: '/assets/aistudio/photo_4_2026-12-19_13-51-26_ca81dad6.jpg',
    filePath: path.join(root, 'public/assets/aistudio/photo_4_2026-12-19_13-51-26_ca81dad6.jpg'),
  },
  {
    urlPath: '/assets/aistudio/photo_7_2026-12-19_13-51-26_8b9056b8.jpg',
    filePath: path.join(root, 'public/assets/aistudio/photo_7_2026-12-19_13-51-26_8b9056b8.jpg'),
  },
  {
    urlPath: '/assets/products/ring-saw-ac8500.jpg',
    filePath: path.join(root, 'public/assets/products/ring-saw-ac8500.jpg'),
  },
  {
    urlPath: '/assets/products/hilti-re500-v4.jpg',
    filePath: path.join(root, 'public/assets/products/hilti-re500-v4.jpg'),
  },
  {
    urlPath: '/assets/products/hilti-te70-clean.jpg',
    filePath: path.join(root, 'public/assets/products/hilti-te70-clean.jpg'),
  },
];

for (const img of imageMap) {
  if (!fs.existsSync(img.filePath)) {
    throw new Error(`Missing image asset: ${img.filePath}`);
  }
  const b64 = fs.readFileSync(img.filePath).toString('base64');
  const dataUri = `data:image/jpeg;base64,${b64}`;
  jsContent = jsContent.split(img.urlPath).join(dataUri);
}

// Escape any accidental </script sequence inside inline JS
const safeJs = jsContent.replace(/<\/script/gi, '<\\/script');

// Replace external stylesheet & module script tags with inline equivalents
// Use a replacer function to avoid special '$' replacement tokens in JS strings
let standalone = htmlRaw
  .replace(/<link[^>]*rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"[^>]*>/i, () => `<style>\n${cssContent}\n</style>`)
  .replace(/<script[^>]*src="\/assets\/[^"]+\.js"[^>]*><\/script>/i, () => '')
  .replace('</body>', () => `<script>\n${safeJs}\n</script>\n</body>`);

// Sanity check that no local /assets/ paths remain inside standalone HTML
const remainingLocal = standalone.match(/\/assets\/(?:aistudio|products)\/[^"']+/g) || [];
if (remainingLocal.length > 0) {
  console.warn('Warning: un-inlined local asset paths:', remainingLocal);
}

fs.mkdirSync(outPublicDir, { recursive: true });
fs.mkdirSync(outDistDir, { recursive: true });

const publicTarget = path.join(outPublicDir, 'saghi-clinic.html');
const distTarget = path.join(outDistDir, 'saghi-clinic.html');

fs.writeFileSync(publicTarget, standalone, 'utf8');
fs.writeFileSync(distTarget, standalone, 'utf8');

const sizeMB = (fs.statSync(publicTarget).size / (1024 * 1024)).toFixed(2);
console.log(`Standalone HTML generated: ${publicTarget} (${sizeMB} MB)`);
console.log(`Mirrored to: ${distTarget}`);
