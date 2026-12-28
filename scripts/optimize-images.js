const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ASSETS_DIR = path.join(__dirname, '..', 'tai-nguyen');

const JOBS = [
  // Hero cover banner
  { src: 'cover-banner.png', out: 'cover-banner.webp', width: 1200, quality: 80 },
  { src: 'cover-banner.png', out: 'cover-banner-640.webp', width: 640, quality: 78 },
  // Logo for header / footer / widget
  { src: 'logo.jpg', out: 'logo-96.webp', width: 96, height: 96, fit: 'cover', quality: 85 },
  // Hero LCP donut collection (unified single asset)
  { src: 'donut-collection.jpg', out: 'donut-collection.webp', width: 828, quality: 80 },
  { src: 'donut-collection.jpg', out: 'donut-collection-480.webp', width: 480, quality: 78 },
  // Product / Gallery / Blog / About images
  { src: 'donut-signature.jpg', out: 'donut-signature.webp', width: 720, quality: 80 },
  { src: 'tart-trung.jpg', out: 'tart-trung.webp', width: 720, quality: 80 },
  { src: 'oreo-cheesecake.jpg', out: 'oreo-cheesecake.webp', width: 720, height: 720, fit: 'cover', quality: 80 },
  { src: 'panna-cotta.jpg', out: 'panna-cotta.webp', width: 720, quality: 80 },
  { src: 'donut-box.jpg', out: 'donut-box.webp', width: 720, quality: 80 },
  { src: 'donut-varieties.jpg', out: 'donut-varieties.webp', width: 460, quality: 80 },
  { src: 'about-poster.jpg', out: 'about-poster.webp', width: 720, quality: 80 },
  // Flavor images (full + mini thumb 80x80)
  { src: 'donut-choco.jpg', out: 'donut-choco.webp', width: 800, quality: 80 },
  { src: 'donut-choco.jpg', out: 'donut-choco-80.webp', width: 80, height: 80, fit: 'cover', quality: 80 },
  { src: 'donut-vani.jpg', out: 'donut-vani.webp', width: 800, quality: 80 },
  { src: 'donut-vani.jpg', out: 'donut-vani-80.webp', width: 80, height: 80, fit: 'cover', quality: 80 },
  { src: 'donut-dau.jpg', out: 'donut-dau.webp', width: 800, quality: 80 },
  { src: 'donut-dau.jpg', out: 'donut-dau-80.webp', width: 80, height: 80, fit: 'cover', quality: 80 },
  { src: 'donut-matcha.jpg', out: 'donut-matcha.webp', width: 800, quality: 80 },
  { src: 'donut-matcha.jpg', out: 'donut-matcha-80.webp', width: 80, height: 80, fit: 'cover', quality: 80 },
  // QR code (high clarity)
  { src: 'qr-vpbank.png', out: 'qr-vpbank.webp', width: 310, height: 310, lossless: true }
];

async function run() {
  const results = [];
  for (const job of JOBS) {
    const srcPath = path.join(ASSETS_DIR, job.src);
    const outPath = path.join(ASSETS_DIR, job.out);
    if (!fs.existsSync(srcPath)) {
      console.warn(`[SKIP] Missing source: ${job.src}`);
      continue;
    }

    const srcStat = fs.statSync(srcPath);
    let pipeline = sharp(srcPath).rotate();
    if (job.width || job.height) {
      pipeline = pipeline.resize({
        width: job.width,
        height: job.height,
        fit: job.fit || 'inside',
        withoutEnlargement: true
      });
    }

    if (job.lossless) {
      pipeline = pipeline.webp({ lossless: true, effort: 6 });
    } else {
      pipeline = pipeline.webp({ quality: job.quality || 80, effort: 5 });
    }

    const info = await pipeline.toFile(outPath);
    const savedPct = Math.round((1 - info.size / srcStat.size) * 100);
    results.push({
      Source: job.src,
      'Src KB': (srcStat.size / 1024).toFixed(1),
      Output: job.out,
      'Out KB': (info.size / 1024).toFixed(1),
      Dim: `${info.width}x${info.height}`,
      Saved: `${savedPct}%`
    });
  }

  console.table(results);
}

run().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
