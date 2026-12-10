// Copies the slip reader (tesseract.js, its engine, the Thai and English models, and jsQR) from node_modules into
// vendor/, which the app serves itself, so slip reading runs fully on the device with no third-party CDN.
// The app has no build step and GitHub Pages serves the repository as it is, so vendor/ is committed.
//
// To update the reader:
//   npm install --no-save tesseract.js@7 @tesseract.js-data/tha @tesseract.js-data/eng jsqr
//   node scripts/copy-ocr-assets.mjs
// then bump VENDOR in sw.js and the versions in vendor/README.md.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const out = 'vendor';
rmSync(`${out}/tesseract`, { recursive: true, force: true });
mkdirSync(`${out}/tesseract/core`, { recursive: true });
mkdirSync(`${out}/tesseract/lang`, { recursive: true });
mkdirSync(`${out}/jsqr`, { recursive: true });

cpSync('node_modules/tesseract.js/dist/tesseract.min.js', `${out}/tesseract/tesseract.min.js`);
cpSync('node_modules/tesseract.js/dist/worker.min.js', `${out}/tesseract/worker.min.js`);
cpSync('node_modules/tesseract.js/LICENSE.md', `${out}/tesseract/LICENSE.md`);
for (const variant of ['', '-simd', '-relaxedsimd']) {
  const file = `tesseract-core${variant}-lstm.wasm.js`;
  cpSync(`node_modules/tesseract.js-core/${file}`, `${out}/tesseract/core/${file}`);
}
cpSync('node_modules/tesseract.js-core/LICENSE', `${out}/tesseract/core/LICENSE`);
for (const lang of ['tha', 'eng']) {
  cpSync(`node_modules/@tesseract.js-data/${lang}/4.0.0_best_int/${lang}.traineddata.gz`, `${out}/tesseract/lang/${lang}.traineddata.gz`);
}
cpSync('node_modules/jsqr/dist/jsQR.js', `${out}/jsqr/jsQR.js`);
cpSync('node_modules/jsqr/LICENSE', `${out}/jsqr/LICENSE`);
console.log('OCR assets copied to', out);
