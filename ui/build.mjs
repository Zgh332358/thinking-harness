import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PLUGIN_ROOT = path.resolve(__dirname, '..');

async function build() {
  const jsResult = await esbuild.build({
    entryPoints: [path.join(__dirname, 'src', 'main.js')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    minify: true,
    write: false,
  });

  const cssRaw = fs.readFileSync(path.join(__dirname, 'src', 'styles.css'), 'utf8');
  const cssResult = await esbuild.transform(cssRaw, {
    loader: 'css',
    minify: true,
  });

  const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
  const bundledJs = jsResult.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');
  const bundledCss = cssResult.code.replace(/<\/style>/gi, '<\\/style>');

  // Use function replacers so $-patterns in minified JS/regexes are never expanded!
  const finalHtml = template
    .replace('/*__INLINE_CSS__*/', () => bundledCss)
    .replace('/*__INLINE_JS__*/', () => bundledJs);

  // Self-check generated HTML & JS syntax before writing
  const doctypes = (finalHtml.match(/<!DOCTYPE/gi) || []).length;
  if (doctypes !== 1) {
    throw new Error(`Corrupted HTML: expected 1 DOCTYPE, found ${doctypes}`);
  }
  new vm.Script(bundledJs);

  const distDir = path.join(PLUGIN_ROOT, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const outPath = path.join(distDir, 'app.html');
  fs.writeFileSync(outPath, finalHtml, 'utf8');

  const kb = (Buffer.byteLength(finalHtml, 'utf8') / 1024).toFixed(1);
  console.log(`[thinking-harness] built & verified dist/app.html (${kb} KB)`);
}

build().catch((err) => {
  console.error('[thinking-harness] build failed:', err);
  process.exit(1);
});
