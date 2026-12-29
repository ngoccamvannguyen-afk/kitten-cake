const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.join(__dirname, '..');

const JS_FILES = [
  'kc-icons.js',
  'i18n.js',
  'app.js',
  'products.js',
  'product.js',
  'blog.js',
  'post.js',
  'cart.js',
  'cart-page.js',
  'order-tracking.js',
  'chat-widget.js'
];

async function run() {
  const results = [];

  // Minify CSS
  const cssIn = path.join(ROOT, 'style.css');
  const cssOut = path.join(ROOT, 'style.min.css');
  await esbuild.build({
    entryPoints: [cssIn],
    outfile: cssOut,
    minify: true,
    charset: 'utf8',
    loader: { '.css': 'css' }
  });
  const cssInSize = fs.statSync(cssIn).size;
  const cssOutSize = fs.statSync(cssOut).size;
  results.push({
    File: 'style.css -> style.min.css',
    'Raw KB': (cssInSize / 1024).toFixed(1),
    'Min KB': (cssOutSize / 1024).toFixed(1),
    Saved: `${Math.round((1 - cssOutSize / cssInSize) * 100)}%`
  });

  // Minify JS files
  for (const file of JS_FILES) {
    const inPath = path.join(ROOT, file);
    if (!fs.existsSync(inPath)) {
      console.warn(`[SKIP] Missing JS: ${file}`);
      continue;
    }
    const outFile = file.replace(/\.js$/, '.min.js');
    const outPath = path.join(ROOT, outFile);

    await esbuild.build({
      entryPoints: [inPath],
      outfile: outPath,
      minify: true,
      charset: 'utf8',
      target: ['es2018'],
      legalComments: 'none'
    });

    const inSize = fs.statSync(inPath).size;
    const outSize = fs.statSync(outPath).size;
    results.push({
      File: `${file} -> ${outFile}`,
      'Raw KB': (inSize / 1024).toFixed(1),
      'Min KB': (outSize / 1024).toFixed(1),
      Saved: `${Math.round((1 - outSize / inSize) * 100)}%`
    });
  }

  console.table(results);
}

run().catch((err) => {
  console.error('Asset minification failed:', err);
  process.exit(1);
});
