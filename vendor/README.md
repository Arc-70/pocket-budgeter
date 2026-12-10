# Third-party files

Used only by the slip scanner (reading bank slips on the device). They're loaded the first time you scan a slip, then kept for offline use. Copied here by `scripts/copy-ocr-assets.mjs`.

| Folder | What | Version | Licence |
|---|---|---|---|
| `tesseract/tesseract.min.js`, `tesseract/worker.min.js` | [tesseract.js](https://github.com/naptha/tesseract.js), text recognition | 7.0.0 | Apache-2.0 (`tesseract/LICENSE.md`) |
| `tesseract/core/` | [tesseract.js-core](https://github.com/naptha/tesseract.js-core), the recognition engine (LSTM builds: plain, SIMD and relaxed SIMD; a phone downloads only the one it can run) | 7.0.0 | Apache-2.0 (`tesseract/core/LICENSE`) |
| `tesseract/lang/tha.traineddata.gz`, `eng.traineddata.gz` | Thai and English models from [tesseract-ocr/tessdata](https://github.com/tesseract-ocr/tessdata) via `@tesseract.js-data/tha` and `@tesseract.js-data/eng` (4.0.0_best_int) | 1.0.0 | Apache-2.0 (models), MIT (packages) |
| `jsqr/jsQR.js` | [jsQR](https://github.com/cozmo/jsQR), QR code reading | 1.4.0 | Apache-2.0 (`jsqr/LICENSE`) |

If you replace any of these, also bump `VENDOR` in `sw.js` so devices fetch the new files.
