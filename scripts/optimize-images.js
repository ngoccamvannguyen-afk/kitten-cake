const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ASSETS_DIR = path.join(__dirname, '..', 'tai-nguyen');
const PRODUCTS_DIR = path.join(ASSETS_DIR, 'products');

const JOBS = [
  // Kitten Charm Logo (JPEG for favicon/OG, WebP for header/footer/widget)
  { src: 'kc-logo.png', out: 'logo.jpg', width: 256, height: 256, fit: 'cover', format: 'jpeg', quality: 90 },
  { src: 'kc-logo.png', out: 'logo-96.webp', width: 96, height: 96, fit: 'cover', quality: 88 },
  // Wide cover banner (luxury pink & gold 4-photo collage)
  { src: 'kc-cover-banner.jpg', out: 'cover-banner.webp', width: 1200, height: 450, fit: 'cover', quality: 78 },
  { src: 'kc-cover-banner.jpg', out: 'cover-banner-640.webp', width: 640, height: 240, fit: 'cover', quality: 76 },
  // Hero LCP editorial image (real Velvet Heart Letter in pink starburst gift box!)
  { src: 'products/velvet-1.jpg', out: 'kc-hero.webp', width: 828, height: 828, fit: 'cover', quality: 76 },
  { src: 'products/velvet-1.jpg', out: 'kc-hero-640.webp', width: 640, height: 640, fit: 'cover', quality: 76 },
  { src: 'products/velvet-1.jpg', out: 'kc-hero-480.webp', width: 480, height: 480, fit: 'cover', quality: 74 },
  // Boutique About poster (real Coquette Letter Edit photo)
  { src: 'products/coquette-1.jpg', out: 'about-poster.webp', width: 720, quality: 76 },
  // Keep QR code (high clarity)
  { src: 'qr-vpbank.png', out: 'qr-vpbank.webp', width: 310, height: 310, lossless: true }
];

// Dynamically add all real product photos in tai-nguyen/products/
if (fs.existsSync(PRODUCTS_DIR)) {
  const prodFiles = fs.readdirSync(PRODUCTS_DIR)
    .filter(f => /\.(jpe?g|png)$/i.test(f))
    .sort((a, b) => a.localeCompare(b));

  for (const file of prodFiles) {
    const base = file.replace(/\.(jpe?g|png)$/i, '');
    JOBS.push({
      src: `products/${file}`,
      out: `products/${base}.webp`,
      width: 720,
      height: 720,
      fit: 'cover',
      quality: 76
    });
    JOBS.push({
      src: `products/${file}`,
      out: `products/${base}-400.webp`,
      width: 400,
      height: 400,
      fit: 'cover',
      quality: 75
    });
    JOBS.push({
      src: `products/${file}`,
      out: `products/${base}-160.webp`,
      width: 160,
      height: 160,
      fit: 'cover',
      quality: 74
    });
    JOBS.push({
      src: `products/${file}`,
      out: `products/${base}-80.webp`,
      width: 80,
      height: 80,
      fit: 'cover',
      quality: 74
    });
  }
}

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
        position: job.position || 'center',
        withoutEnlargement: true
      });
    }

    if (job.format === 'jpeg') {
      pipeline = pipeline.jpeg({ quality: job.quality || 88, mozjpeg: true });
    } else if (job.lossless) {
      pipeline = pipeline.webp({ lossless: true, effort: 6 });
    } else {
      pipeline = pipeline.webp({ quality: job.quality || 76, effort: 6, smartSubsample: true });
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
