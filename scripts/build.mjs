import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });

// Copy index.html
fs.copyFileSync(
  path.join(ROOT_DIR, 'index.html'),
  path.join(DIST_DIR, 'index.html')
);

// Copy css, js (excluding unit test file), and assets directories
fs.cpSync(path.join(ROOT_DIR, 'css'), path.join(DIST_DIR, 'css'), {
  recursive: true,
});

fs.mkdirSync(path.join(DIST_DIR, 'js'), { recursive: true });
for (const entry of fs.readdirSync(path.join(ROOT_DIR, 'js'))) {
  if (entry.endsWith('.test.mjs')) continue;
  fs.copyFileSync(
    path.join(ROOT_DIR, 'js', entry),
    path.join(DIST_DIR, 'js', entry)
  );
}

fs.cpSync(path.join(ROOT_DIR, 'assets'), path.join(DIST_DIR, 'assets'), {
  recursive: true,
});

// Copy .nojekyll for clean GitHub Pages static serving
fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');

console.log('Built pure HTML/CSS/JS static bundle to dist/');
