const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// URL normalization middleware for Vercel Serverless environment
app.use((req, res, next) => {
  const apiEndpoints = [
    '/content', '/orders', '/auth', '/products', '/voucher',
    '/upload', '/backup', '/restore', '/categories', '/articles', '/blog-categories'
  ];
  const isHtmlOrStatic = req.url.includes('.html') || req.url.includes('.js') || req.url.includes('.css');
  const isCatalogHtmlPage = req.method === 'GET' && /^\/products(?:\?|$)/i.test(req.url);
  if (!isHtmlOrStatic && !isCatalogHtmlPage && apiEndpoints.some(ep => req.url === ep || req.url.startsWith(ep + '/') || req.url.startsWith(ep + '?'))) {
    req.url = '/api' + req.url;
  }
  next();
});

const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'content.json');
const BACKUP_FILE = path.join(DATA_DIR, 'content.backup.json');
const UPLOAD_DIR = path.join(__dirname, '..', 'tai-nguyen');

// Ensure directories exist
try {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
} catch (e) {
  // Read-only filesystem in serverless environments
}

// Default bundled data fallback
let defaultContent = null;
try {
  defaultContent = require('../data/content.json');
} catch (e) {
  console.log('Default content fallback load:', e?.message);
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBase = path.basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-');
    const uniqueName = `${cleanBase}-${Date.now()}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif|svg/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) {
      return cb(null, true);
    }
    cb(new Error('Chỉ chấp nhận các định dạng ảnh: JPG, PNG, WEBP, GIF, SVG!'));
  }
});

let inMemoryContent = null;

// Helper: Read content safely
function readContent() {
  if (inMemoryContent) {
    return JSON.parse(JSON.stringify(inMemoryContent));
  }
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      inMemoryContent = parsed;
      return parsed;
    }
  } catch (err) {
    console.error('Error reading data file:', err);
    if (fs.existsSync(BACKUP_FILE)) {
      try {
        const raw = fs.readFileSync(BACKUP_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        inMemoryContent = parsed;
        return parsed;
      } catch (e) {}
    }
  }
  if (defaultContent) {
    inMemoryContent = JSON.parse(JSON.stringify(defaultContent));
    return inMemoryContent;
  }
  return null;
}

// Helper: Save content safely with backup
function saveContent(data) {
  data.updatedAt = Date.now();
  inMemoryContent = JSON.parse(JSON.stringify(data));
  try {
    if (fs.existsSync(DATA_FILE)) {
      try { fs.copyFileSync(DATA_FILE, BACKUP_FILE); } catch (e) {}
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.warn('Filesystem read-only (serverless instance), cached in-memory:', err.message);
    return true;
  }
}

// ---------------- API ROUTES ----------------

// Health check route
app.get('/api', (req, res) => {
  res.json({ success: true, message: 'Kitten Charm E-Commerce API is running!' });
});

// GET /api/content
app.get('/api/content', (req, res) => {
  const isAdminOrBypass = Boolean(req.headers['x-admin-token'] || req.query?.nocache);
  if (isAdminOrBypass) {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  } else {
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
  }
  const data = readContent();
  if (!data) {
    return res.status(500).json({ error: 'Không thể đọc dữ liệu nội dung.' });
  }
  const { adminAuth, orders, ...publicContent } = data;
  res.json({ success: true, data: publicContent, updatedAt: data.updatedAt || Date.now() });
});

// ALL /api/forbidden & sensitive paths (block direct access via Vercel rewrite)
app.all(['/data', '/data/*', '/docs', '/docs/*', '/scripts', '/scripts/*', '/.agents', '/.agents/*', '/api/forbidden'], (req, res) => {
  res.status(403).json({ success: false, error: 'Forbidden' });
});

// Admin authentication middleware
function requireAdminToken(req, res, next) {
  const headerToken = req.headers['x-admin-token'];
  const authHeader = req.headers['authorization'] || '';
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const queryToken = typeof req.query?.token === 'string' ? req.query.token.trim() : '';
  const token = String(headerToken || bearerToken || queryToken || '').trim();
  if (!token || (!token.startsWith('kc_admin_') && !token.startsWith('mr_admin_') && !token.startsWith('kitten_admin_'))) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }
  next();
}

function slugifyVi(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getProductSlug(item) {
  if (item && typeof item.slug === 'string' && item.slug.trim()) return item.slug.trim();
  return slugifyVi(item?.name || item?.id || 'san-pham');
}

function getArticleSlug(article) {
  if (article && typeof article.slug === 'string' && article.slug.trim()) return article.slug.trim();
  return slugifyVi(article?.title || article?.id || 'bai-viet');
}

function toRootPath(p) {
  const val = String(p || '').trim();
  if (!val) return '';
  if (/^(https?:\/\/|data:|\/)/i.test(val)) return val;
  return '/' + val.replace(/^\/+/, '');
}

// GET /sitemap.xml & /api/sitemap.xml (Dynamic SEO Sitemap)
app.get(['/sitemap.xml', '/api/sitemap.xml'], (req, res) => {
  const baseUrl = 'https://kitten-charm.vercel.app';
  const escapeXml = (str) => String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  const data = readContent() || {};
  const globalLastmod = (() => {
    const ts = Number(data.updatedAt);
    if (!Number.isNaN(ts) && ts > 0) {
      try { return new Date(ts).toISOString().slice(0, 10); } catch (e) {}
    }
    return '2026-12-29';
  })();

  const urls = [
    { loc: `${baseUrl}/`, lastmod: globalLastmod, changefreq: 'daily', priority: '1.0' },
    { loc: `${baseUrl}/products`, lastmod: globalLastmod, changefreq: 'daily', priority: '0.9' },
    { loc: `${baseUrl}/blog`, lastmod: globalLastmod, changefreq: 'weekly', priority: '0.8' }
  ];

  const items = Array.isArray(data?.menu?.items) ? data.menu.items : [];
  items.forEach((item) => {
    if (item && item.id && item.status !== 'inactive') {
      const slug = getProductSlug(item);
      urls.push({
        loc: `${baseUrl}/san-pham/${encodeURIComponent(slug)}`,
        lastmod: globalLastmod,
        changefreq: 'weekly',
        priority: '0.8'
      });
    }
  });

  const articles = Array.isArray(data?.articles) ? data.articles : [];
  articles.forEach((article) => {
    if (article && article.id) {
      const slug = getArticleSlug(article);
      const entry = {
        loc: `${baseUrl}/blog/${encodeURIComponent(slug)}`,
        changefreq: 'monthly',
        priority: '0.7'
      };
      const lmDate = (typeof article.updatedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(article.updatedDate.trim()))
        ? article.updatedDate.trim()
        : (typeof article.publishDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(article.publishDate.trim()) ? article.publishDate.trim() : globalLastmod);
      if (lmDate) {
        entry.lastmod = lmDate;
      }
      urls.push(entry);
    }
  });

  const xmlBody = urls.map((u) => {
    const lastmodTag = u.lastmod ? `\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>` : '';
    return `  <url>\n    <loc>${escapeXml(u.loc)}</loc>${lastmodTag}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlBody}\n</urlset>`;
  res.setHeader('Content-Type', 'application/xml; charset=UTF-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(xml);
});

// ---------------- SSR SEO HELPERS ----------------
const SITE_BASE_URL = 'https://kitten-charm.vercel.app';

function toVariantImg(url, size) {
  const normalized = toRootPath(url);
  if (!normalized) return '';
  if (/^\/tai-nguyen\/products\/((?:coquette|nova|seashell|twin|velvet)-\d+)\.webp$/i.test(normalized)) {
    return normalized.replace(/\.webp$/i, `-${size}.webp`);
  }
  return normalized;
}

function fmtVnd(amount) {
  if (isNaN(amount)) return '0đ';
  return Number(amount).toLocaleString('vi-VN') + 'đ';
}

const SSR_ALPHABET_AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function getNormalizedLetterInvSsr(flavorObj, productObj) {
  const fallbackStatus = (productObj?.inStock === false || productObj?.stockStatus === 'out_of_stock')
    ? 'out_of_stock'
    : ((productObj?.stockStatus === 'in_stock' || productObj?.inStock === true) ? 'in_stock' : 'pre_order');
  const raw = (flavorObj && typeof flavorObj === 'object' && flavorObj.letterInventory && typeof flavorObj.letterInventory === 'object')
    ? flavorObj.letterInventory
    : {};
  const out = {};
  SSR_ALPHABET_AZ.forEach(l => {
    const val = raw[l];
    out[l] = (val === 'in_stock' || val === 'pre_order' || val === 'out_of_stock') ? val : fallbackStatus;
  });
  return out;
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function stripHtmlTags(str) {
  return String(str || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toAbsoluteUrl(imgPath) {
  const val = String(imgPath || '').trim();
  if (!val) return `${SITE_BASE_URL}/tai-nguyen/cover-banner.webp`;
  if (/^https?:\/\//i.test(val)) return val;
  return `${SITE_BASE_URL}/${val.replace(/^\/+/, '')}`;
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function sendNotFoundPage(res) {
  try {
    const notFoundPath = path.join(__dirname, '..', '404.html');
    const html404 = fs.readFileSync(notFoundPath, 'utf8');
    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    return res.status(404).send(html404);
  } catch (e) {
    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    return res.status(404).send('<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="robots" content="noindex, follow"><title>404 - Không tìm thấy trang | Kitten Charm</title></head><body><h1>404 - Không tìm thấy trang</h1><p><a href="/">Về Trang chủ</a> | <a href="/products">Xem Bộ sưu tập</a></p></body></html>');
  }
}

function buildTocAndInjectHeadingIds(rawHtml) {
  const html = String(rawHtml || '');
  const usedIds = new Map();
  const headings = [];

  const updatedHtml = html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (full, tag, attrs, inner) => {
    const level = tag.toLowerCase() === 'h2' ? 2 : 3;
    const text = stripHtmlTags(inner);
    if (!text) return full;

    let idMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
    let finalId = idMatch ? idMatch[1].trim() : '';
    let newAttrs = attrs;
    if (!finalId) {
      const baseSlug = slugifyVi(text) || `muc-${headings.length + 1}`;
      const count = (usedIds.get(baseSlug) || 0) + 1;
      usedIds.set(baseSlug, count);
      finalId = count === 1 ? baseSlug : `${baseSlug}-${count}`;
      newAttrs = `${attrs} id="${escapeHtmlAttr(finalId)}"`;
    } else {
      usedIds.set(finalId, (usedIds.get(finalId) || 0) + 1);
    }

    headings.push({ level, id: finalId, text });
    return `<${tag}${newAttrs}>${inner}</${tag}>`;
  });

  let tocHtml = '';
  if (headings.length >= 2) {
    const itemsHtml = headings.map((h) => {
      const cls = h.level === 3 ? ' class="toc-subitem"' : '';
      return `<li${cls}><a href="#${escapeHtmlAttr(h.id)}">${escapeHtmlText(h.text)}</a></li>`;
    }).join('\n          ');
    tocHtml = `<nav class="post-toc" id="postToc" aria-label="Mục lục bài viết">
        <div class="post-toc-header">
          <span class="post-toc-title"><i class="fas fa-list-ul"></i> Mục lục bài viết</span>
          <button type="button" class="post-toc-toggle" id="postTocToggle" aria-expanded="true" aria-controls="postTocList">Thu gọn</button>
        </div>
        <ol class="post-toc-list" id="postTocList">
          ${itemsHtml}
        </ol>
      </nav>`;
  }

  return { contentHtml: updatedHtml, tocHtml };
}

const PRODUCT_DEFAULT_FAQS = [
  {
    q: 'Đặt trước (Pre-order) dây chuyền charm chữ cái mất bao lâu?',
    a: 'Các thiết kế Pre-order tại Kitten Charm có thời gian chuẩn bị từ 10–15 ngày kể từ khi xác nhận đơn. Ngay khi hàng về boutique Quận 7, shop sẽ kiểm định kỹ và đóng hộp giao hỏa tốc cho nàng.'
  },
  {
    q: 'Dây chuyền mạ vàng 18K có an toàn cho da nhạy cảm không?',
    a: 'Sản phẩm sử dụng dây thép titan hoặc đồng thân thiện môi trường mạ vàng thật, không chứa niken hay chì nên dịu nhẹ với da nhạy cảm. Để giữ màu bền đẹp, nàng nên tháo ra khi tắm hoặc tiếp xúc trực tiếp với nước hoa.'
  },
  {
    q: 'Mỗi đơn hàng có tặng kèm hộp quà và bảo hành không?',
    a: 'Mỗi đơn hàng đều tặng kèm hộp trang sức, hộp bảo vệ và túi chống oxy hóa. Kitten Charm hỗ trợ đổi trả trong 7 ngày, đổi mới miễn phí trong 3 tháng nếu lỗi chất lượng và bảo hành kỹ thuật 6 tháng.'
  }
];

function renderProductHtml(req, res) {
  try {
    const templatePath = path.join(__dirname, '..', 'product.html');
    let html = fs.readFileSync(templatePath, 'utf8');
    const data = readContent() || {};
    const items = Array.isArray(data?.menu?.items) ? data.menu.items : [];
    const requestedKey = String(req.params?.slug || req.query?.slug || req.query?.id || '').trim();
    const exactProduct = items.find(i => i && (i.id === requestedKey || getProductSlug(i) === requestedKey));
    if (!exactProduct && /^menu_\d+$/i.test(requestedKey)) {
      res.setHeader('Content-Type', 'text/html; charset=UTF-8');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.status(410).send(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Sản phẩm đã ngừng kinh doanh (410) - Kitten Charm</title>
  <link rel="stylesheet" href="/style.min.css?v=20261242">
</head>
<body style="background:#fff6fa; color:#23141c; font-family:'Be Vietnam Pro',sans-serif; margin:0; padding:60px 20px; text-align:center;">
  <main style="max-width:560px; margin:0 auto; background:#fff; border:1px solid rgba(201,162,75,0.35); border-radius:20px; padding:40px 28px; box-shadow:0 12px 32px rgba(194,24,110,0.08);">
    <p style="font-size:0.85rem; font-weight:700; letter-spacing:1.5px; color:#c2186e; text-transform:uppercase; margin:0 0 10px;">410 • Gone</p>
    <h1 style="font-family:'Cormorant Garamond',serif; font-size:2rem; margin:0 0 14px;">Sản phẩm cũ đã ngừng kinh doanh</h1>
    <p style="line-height:1.65; color:#5d4850; margin:0 0 26px;">Đường dẫn này thuộc danh mục cũ không còn hoạt động. Hiện tại <strong>Kitten Charm</strong> chuyên thiết kế <strong>dây chuyền charm chữ cái A–Z, xà cừ ánh ngọc &amp; pha lê hồng mạ vàng 18K</strong> phong cách Coquette tiểu thư.</p>
    <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
      <a href="/products" class="btn btn-primary" style="text-decoration:none; padding:12px 22px; border-radius:999px;">Khám phá Bộ Sưu Tập</a>
      <a href="/" class="btn btn-outline" style="text-decoration:none; padding:12px 22px; border-radius:999px;">Về Trang Chủ</a>
    </div>
  </main>
</body>
</html>`);
    }
    if (requestedKey && !exactProduct) {
      return sendNotFoundPage(res);
    }
    const product =
      exactProduct ||
      items.find(i => i && i.id === 'kc_1') ||
      items[0] ||
      null;

    if (product) {
      const canonicalId = product.id || 'prod_1';
      const canonicalSlug = getProductSlug(product);
      const reqPath = (req.path || '').toLowerCase();
      if (reqPath === '/product' || reqPath === '/product.html') {
        return res.redirect(301, `/san-pham/${encodeURIComponent(canonicalSlug)}`);
      }
      const canonicalUrl = `${SITE_BASE_URL}/san-pham/${encodeURIComponent(canonicalSlug)}`;
      const title = `${product.name} - Kitten Charm Quận 7`;
      const rawDesc = stripHtmlTags(product.description) || `${product.name} - Trang sức tiểu thư & phụ kiện sang chảnh tại Kitten Charm Quận 7.`;
      const desc = rawDesc.length > 160 ? rawDesc.slice(0, 157).trim() + '...' : rawDesc;
      const primaryImgRel = (Array.isArray(product.gallery) && product.gallery[0]) || product.image || '/tai-nguyen/products/coquette-1.webp';
      const primaryImgRoot = toRootPath(primaryImgRel);
      const primaryImg400 = toVariantImg(primaryImgRoot, 400);
      const primaryImgAbs = toAbsoluteUrl(primaryImgRel);
      const gallery = ((Array.isArray(product.gallery) && product.gallery.length > 0) ? product.gallery : [primaryImgRel]).map(toRootPath);
      const defaultFlavors = [
        { name: 'Gold', image: gallery[0] },
        { name: 'Silver', image: gallery[0] }
      ];
      const flavors = ((Array.isArray(product.flavors) && product.flavors.length > 0) ? product.flavors : defaultFlavors).map(f =>
        typeof f === 'string' ? { name: f, image: gallery[0] } : { ...f, image: toRootPath(f.image || gallery[0]) }
      );
      const firstFlavor = flavors[0];
      const inv = getNormalizedLetterInvSsr(firstFlavor, product);
      const activeLetter = SSR_ALPHABET_AZ.find(l => inv[l] !== 'out_of_stock') || 'A';
      const activeLetterStatus = inv[activeLetter] || 'pre_order';
      const letterLabelVi = activeLetterStatus === 'in_stock' ? 'Có sẵn' : (activeLetterStatus === 'out_of_stock' ? 'Tạm hết' : 'Pre-order (10–15 ngày)');
      const statusBadgeHtml = activeLetterStatus === 'out_of_stock'
        ? `<div class="pdp-stock-status out-of-stock" id="pdpStockStatus"><i class="fas fa-times-circle"></i> Chữ ${activeLetter} tạm hết hàng</div>`
        : (activeLetterStatus === 'pre_order'
          ? `<div class="pdp-stock-status pre-order" id="pdpStockStatus"><i class="fas fa-calendar-check"></i> Chữ ${activeLetter} • Pre-order (10–15 ngày)</div>`
          : `<div class="pdp-stock-status in-stock" id="pdpStockStatus"><i class="fas fa-check-circle"></i> Chữ ${activeLetter} • Sẵn hàng tại boutique</div>`);
      const thumbsHtml = gallery.map((imgUrl, idx) => {
        const t160 = toVariantImg(imgUrl, 160);
        const thumbAlt = `${product.name} - góc chụp ${idx + 1} Kitten Charm`;
        return `<div class="pdp-thumb-item ${idx === 0 ? 'active' : ''}" data-img="${escapeHtmlAttr(imgUrl)}"><img src="${escapeHtmlAttr(t160)}" alt="${escapeHtmlAttr(thumbAlt)}" width="76" height="76" decoding="async"></div>`;
      }).join('');
      const flavorsHtml = flavors.map((fObj, idx) => {
        const lowerName = String(fObj.name || '').toLowerCase();
        const isSilver = lowerName.includes('silver') || lowerName.includes('bạc');
        const swatchCls = isSilver ? 'swatch-silver' : 'swatch-gold';
        return `<button type="button" class="flavor-pill color-pill ${idx === 0 ? 'active' : ''}" data-flavor-idx="${idx}"><span class="color-swatch-dot ${swatchCls}"></span><span>${escapeHtmlText(fObj.name)}</span><i class="fas fa-check checkmark"></i></button>`;
      }).join('');
      const lettersHtml = SSR_ALPHABET_AZ.map(l => {
        const st = inv[l] || 'pre_order';
        const stText = st === 'in_stock' ? 'Có sẵn' : (st === 'out_of_stock' ? 'Tạm hết' : 'Pre-order');
        return `<button type="button" class="letter-tile status-${st} ${l === activeLetter ? 'active' : ''}" data-letter="${l}" title="Chữ ${l} — ${stText}"${st === 'out_of_stock' ? ' disabled' : ''}>${l}</button>`;
      }).join('');
      const priceText = fmtVnd(product.price);
      const imgSrcsetAttr = primaryImg400 !== primaryImgRoot
        ? ` srcset="${escapeHtmlAttr(primaryImg400)} 400w, ${escapeHtmlAttr(primaryImgRoot)} 720w" sizes="(max-width: 768px) 92vw, 520px"`
        : '';
      const preloadLinkHtml = primaryImg400 !== primaryImgRoot
        ? `<link rel="preload" as="image" href="${escapeHtmlAttr(primaryImgRoot)}" imagesrcset="${escapeHtmlAttr(primaryImg400)} 400w, ${escapeHtmlAttr(primaryImgRoot)} 720w" imagesizes="(max-width: 768px) 92vw, 520px" fetchpriority="high">`
        : `<link rel="preload" as="image" href="${escapeHtmlAttr(primaryImgRoot)}" fetchpriority="high">`;
      const relatedProducts = items.filter(i => i && i.id !== product.id && i.status !== 'inactive').slice(0, 3);
      const ssrPayload = {
        product,
        related: relatedProducts,
        general: data.general || null,
        updatedAt: data.updatedAt || 0
      };
      const isOutOfStock = product.inStock === false || product.stockStatus === 'out_of_stock';
      const isPreOrder = product.stockStatus === 'pre_order' || product.inStock === 'pre_order' || product.isPreOrder === true;
      const availability = isOutOfStock
        ? 'https://schema.org/OutOfStock'
        : isPreOrder
          ? 'https://schema.org/PreOrder'
          : 'https://schema.org/InStock';

      const productMaterial = (product.details && product.details.material)
        ? String(product.details.material)
        : 'Thép titan / Đồng thân thiện môi trường mạ vàng 18K';
      const productLength = (product.details && product.details.length)
        ? String(product.details.length)
        : '40 + 5cm (có thể điều chỉnh)';
      const productSize = (product.details && product.details.size)
        ? String(product.details.size)
        : 'Đo thủ công có thể sai số nhỏ';
      const productColors = flavors.map(f => String(f.name || '').trim()).filter(Boolean);

      const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            '@id': `${canonicalUrl}#product`,
            name: product.name,
            description: rawDesc,
            image: gallery.map(toAbsoluteUrl),
            sku: canonicalId,
            material: productMaterial,
            color: productColors.length > 0 ? productColors : ['Gold', 'Silver'],
            brand: {
              '@type': 'Brand',
              name: 'Kitten Charm'
            },
            offers: {
              '@type': 'Offer',
              url: canonicalUrl,
              priceCurrency: 'VND',
              price: Number(product.price) || 0,
              priceValidUntil: '2027-12-31',
              availability,
              itemCondition: 'https://schema.org/NewCondition',
              seller: {
                '@id': `${SITE_BASE_URL}/#jewelrystore`,
                '@type': 'Organization',
                name: 'Kitten Charm'
              },
              shippingDetails: [
                {
                  '@type': 'OfferShippingDetails',
                  shippingRate: {
                    '@type': 'MonetaryAmount',
                    value: 20000,
                    currency: 'VND'
                  },
                  shippingDestination: {
                    '@type': 'DefinedRegion',
                    addressCountry: 'VN',
                    addressRegion: 'TP. Hồ Chí Minh'
                  },
                  deliveryTime: {
                    '@type': 'ShippingDeliveryTime',
                    handlingTime: {
                      '@type': 'QuantitativeValue',
                      minValue: 10,
                      maxValue: 15,
                      unitCode: 'DAY'
                    },
                    transitTime: {
                      '@type': 'QuantitativeValue',
                      minValue: 0,
                      maxValue: 1,
                      unitCode: 'DAY'
                    }
                  }
                },
                {
                  '@type': 'OfferShippingDetails',
                  shippingRate: {
                    '@type': 'MonetaryAmount',
                    value: 30000,
                    currency: 'VND'
                  },
                  shippingDestination: {
                    '@type': 'DefinedRegion',
                    addressCountry: 'VN'
                  },
                  deliveryTime: {
                    '@type': 'ShippingDeliveryTime',
                    handlingTime: {
                      '@type': 'QuantitativeValue',
                      minValue: 10,
                      maxValue: 15,
                      unitCode: 'DAY'
                    },
                    transitTime: {
                      '@type': 'QuantitativeValue',
                      minValue: 2,
                      maxValue: 4,
                      unitCode: 'DAY'
                    }
                  }
                }
              ],
              hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'VN',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 7,
                returnMethod: 'https://schema.org/ReturnByMail',
                returnFees: 'https://schema.org/ReturnShippingFees'
              }
            }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Bộ sưu tập', item: `${SITE_BASE_URL}/products` },
              { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl }
            ]
          },
          {
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            mainEntity: PRODUCT_DEFAULT_FAQS.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.a
              }
            }))
          }
        ]
      };

      html = html
        .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtmlText(title)}</title>`)
        .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="description" content="${escapeHtmlAttr(desc)}">`)
        .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, () => `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}">`)
        .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:title" content="${escapeHtmlAttr(title)}">`)
        .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:description" content="${escapeHtmlAttr(desc)}">`)
        .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}">`)
        .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:image" content="${escapeHtmlAttr(primaryImgAbs)}">`)
        .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:title" content="${escapeHtmlAttr(title)}">`)
        .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:description" content="${escapeHtmlAttr(desc)}">`)
        .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:image" content="${escapeHtmlAttr(primaryImgAbs)}">`)
        .replace('<!-- SEO_SCHEMA_JSONLD -->', () => `<script type="application/ld+json">${safeJsonLd(jsonLd)}</script>`)
        .replace('<!-- SSR_PRELOAD_IMAGE -->', () => preloadLinkHtml)
        .replace('<!-- SSR_INITIAL_DATA -->', () => `<script id="ssrInitialData" type="application/json">${safeJsonLd(ssrPayload)}</script>`)
        .replace(/<div class="pdp-container">/i, () => `<div class="pdp-container" data-ssr-slug="${escapeHtmlAttr(canonicalSlug)}" data-ssr-lang="vi">`)
        .replace(/<li id="breadcrumbCurrentItem" class="active">[\s\S]*?<\/li>/i, () => `<li id="breadcrumbCurrentItem" class="active">${escapeHtmlText(product.name)}</li>`)
        .replace(/<span class="pdp-badge" id="pdpBadge">[\s\S]*?<\/span>/i, () => product.badge ? `<span class="pdp-badge" id="pdpBadge">${escapeHtmlText(product.badge)}</span>` : `<span class="pdp-badge" id="pdpBadge" style="display:none;"></span>`)
        .replace(/<div class="pdp-tag" id="pdpTag">[\s\S]*?<\/div>/i, () => `<div class="pdp-tag" id="pdpTag">${escapeHtmlText(product.tag || '💎 Trang Sức')}</div>`)
        .replace(/<h1[^>]*\bid="pdpTitle"[^>]*>[\s\S]*?<\/h1>/i, () => `<h1 class="pdp-title" id="pdpTitle">${escapeHtmlText(product.name)}</h1>`)
        .replace(/<div class="pdp-price" id="pdpPrice">[\s\S]*?<\/div>/i, () => `<div class="pdp-price" id="pdpPrice">${escapeHtmlText(priceText)}</div>`)
        .replace(/<strong id="pdpSubtotalDisplay">[\s\S]*?<\/strong>/i, () => `<strong id="pdpSubtotalDisplay">${escapeHtmlText(priceText)}</strong>`)
        .replace(/<div class="pdp-stock-status[^"]*" id="pdpStockStatus">[\s\S]*?<\/div>/i, () => statusBadgeHtml)
        .replace(/<p class="pdp-desc" id="pdpDesc">[\s\S]*?<\/p>/i, () => `<p class="pdp-desc" id="pdpDesc">${escapeHtmlText(rawDesc)}</p>`)
        .replace(/<img id="pdpMainImg"[^>]*>/i, () => `<img id="pdpMainImg" src="${escapeHtmlAttr(primaryImgRoot)}"${imgSrcsetAttr} alt="${escapeHtmlAttr(product.name)}" width="600" height="600" fetchpriority="high" decoding="async">`)
        .replace(/<div class="pdp-thumbnails" id="pdpThumbnails"><\/div>/i, () => `<div class="pdp-thumbnails" id="pdpThumbnails">${thumbsHtml}</div>`)
        .replace(/<span class="selected-flavor-name" id="selectedFlavorName">[\s\S]*?<\/span>/i, () => `<span class="selected-flavor-name" id="selectedFlavorName">${escapeHtmlText(firstFlavor.name)}</span>`)
        .replace(/<div class="flavor-selector" id="flavorSelector"><\/div>/i, () => `<div class="flavor-selector" id="flavorSelector">${flavorsHtml}</div>`)
        .replace(/<span class="selected-flavor-name" id="selectedLetterDisplay">[\s\S]*?<\/span>/i, () => `<span class="selected-flavor-name" id="selectedLetterDisplay">Chữ ${activeLetter} • ${letterLabelVi}</span>`)
        .replace(/<div class="letter-grid-az" id="pdpLetterGrid"><\/div>/i, () => `<div class="letter-grid-az" id="pdpLetterGrid">${lettersHtml}</div>`)
        .replace(/<span class="pdp-spec-value" id="pdpSpecLength">[\s\S]*?<\/span>/i, () => `<span class="pdp-spec-value" id="pdpSpecLength">${escapeHtmlText(productLength)}</span>`)
        .replace(/<span class="pdp-spec-value" id="pdpSpecMaterial">[\s\S]*?<\/span>/i, () => `<span class="pdp-spec-value" id="pdpSpecMaterial">${escapeHtmlText(productMaterial)}</span>`)
        .replace(/<span class="pdp-spec-value" id="pdpSpecSize">[\s\S]*?<\/span>/i, () => `<span class="pdp-spec-value" id="pdpSpecSize">${escapeHtmlText(productSize)}</span>`);
    }

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    return res.status(200).send(html);
  } catch (err) {
    console.error('SSR Product Error:', err);
    return res.status(500).send('Internal Server Error');
  }
}

function renderPostHtml(req, res) {
  try {
    const templatePath = path.join(__dirname, '..', 'post.html');
    let html = fs.readFileSync(templatePath, 'utf8');
    const data = readContent() || {};
    const articles = Array.isArray(data?.articles) ? data.articles : [];
    const requestedKey = String(req.params?.slug || req.query?.id || req.query?.slug || '').trim();
    const exactArticle = articles.find(a => a && (a.id === requestedKey || getArticleSlug(a) === requestedKey));
    if (requestedKey && !exactArticle) {
      return sendNotFoundPage(res);
    }
    const article = exactArticle || articles[0] || null;

    if (article) {
      const canonicalSlug = getArticleSlug(article);
      const reqPath = (req.path || '').toLowerCase();
      if (reqPath === '/post' || reqPath === '/post.html') {
        return res.redirect(301, `/blog/${encodeURIComponent(canonicalSlug)}`);
      }
      const canonicalUrl = `${SITE_BASE_URL}/blog/${encodeURIComponent(canonicalSlug)}`;
      const title = `${article.title} - Kitten Charm`;
      const rawDesc = stripHtmlTags(article.excerpt || article.content) || `${article.title} - Tạp chí phong cách & cẩm nang trang sức từ Kitten Charm.`;
      const desc = rawDesc.length > 160 ? rawDesc.slice(0, 157).trim() + '...' : rawDesc;
      const coverRel = article.coverImage || '/tai-nguyen/products/coquette-1.webp';
      const coverRoot = toRootPath(coverRel);
      const cover400 = toVariantImg(coverRoot, 400);
      const coverAbs = toAbsoluteUrl(coverRel);
      const coverSrcset = cover400 !== coverRoot
        ? ` srcset="${escapeHtmlAttr(cover400)} 400w, ${escapeHtmlAttr(coverRoot)} 720w" sizes="(max-width: 768px) 92vw, 720px"`
        : '';
      const postPreloadHtml = cover400 !== coverRoot
        ? `<link rel="preload" as="image" href="${escapeHtmlAttr(coverRoot)}" imagesrcset="${escapeHtmlAttr(cover400)} 400w, ${escapeHtmlAttr(coverRoot)} 720w" imagesizes="(max-width: 768px) 92vw, 720px" fetchpriority="high">`
        : `<link rel="preload" as="image" href="${escapeHtmlAttr(coverRoot)}" fetchpriority="high">`;
      const authorName = article.author || 'Kitten Charm';
      const publishDate = (typeof article.publishDate === 'string' && article.publishDate.trim()) ? article.publishDate.trim() : '';
      const menuItems = Array.isArray(data?.menu?.items) ? data.menu.items : [];
      const featuredProduct = article.featuredProductId ? (menuItems.find(p => p && p.id === article.featuredProductId) || null) : null;
      const relatedArticles = articles.filter(a => a && a.id !== article.id).slice(0, 3);
      const tagsHtml = Array.isArray(article.tags)
        ? article.tags.map(t => `<span style="background:#fde4ef; color:#9e1058; padding:4px 10px; border-radius:12px; font-size:0.8rem; font-weight:700;">#${escapeHtmlText(t)}</span>`).join('')
        : '';
      const relatedHtml = relatedArticles.map(r => {
        const rSlug = getArticleSlug(r);
        const rImg160 = toVariantImg(r.coverImage || '/tai-nguyen/products/coquette-1.webp', 160);
        return `<div style="display:flex; gap:12px; align-items:center;"><img src="${escapeHtmlAttr(rImg160)}" alt="${escapeHtmlAttr(r.title)}" width="70" height="70" loading="lazy" decoding="async" style="width:70px; height:70px; object-fit:cover; border-radius:10px; flex-shrink:0;"><div><h3 style="font-size:0.92rem; margin:0 0 4px 0; line-height:1.4; font-weight:700;"><a href="/blog/${encodeURIComponent(rSlug)}" style="color:#23141c; text-decoration:none;">${escapeHtmlText(r.title)}</a></h3><span style="font-size:0.75rem; color:#5d4850;"><i class="fas fa-calendar-alt"></i> ${escapeHtmlText(r.publishDate || '')}</span></div></div>`;
      }).join('');
      const { contentHtml: contentWithIds, tocHtml } = buildTocAndInjectHeadingIds(article.content || '');
      const updatedDate = (typeof article.updatedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(article.updatedDate.trim()))
        ? article.updatedDate.trim()
        : publishDate;
      const ssrPostPayload = {
        article,
        featuredProduct,
        related: relatedArticles,
        general: data.general || null,
        updatedAt: data.updatedAt || 0
      };

      const blogPosting = {
        '@type': 'BlogPosting',
        '@id': `${canonicalUrl}#article`,
        headline: article.title,
        description: desc,
        image: [coverAbs],
        inLanguage: 'vi-VN',
        articleSection: article.categoryName || 'Tạp Chí Phong Cách',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl
        },
        author: {
          '@type': 'Person',
          name: authorName,
          jobTitle: 'Chuyên gia Styling & Trang sức Coquette',
          url: `${SITE_BASE_URL}/#about`,
          worksFor: {
            '@id': `${SITE_BASE_URL}/#jewelrystore`
          }
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE_BASE_URL}/#jewelrystore`,
          name: 'Kitten Charm',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_BASE_URL}/tai-nguyen/logo.jpg`
          }
        }
      };
      if (Array.isArray(article.tags) && article.tags.length > 0) {
        blogPosting.keywords = article.tags.join(', ');
      }
      if (/^\d{4}-\d{2}-\d{2}$/.test(publishDate)) {
        blogPosting.datePublished = publishDate;
        blogPosting.dateModified = updatedDate || publishDate;
      } else if (updatedDate) {
        blogPosting.dateModified = updatedDate;
      }

      const graph = [
        blogPosting,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Tạp chí', item: `${SITE_BASE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl }
          ]
        }
      ];

      if (Array.isArray(article.faqs) && article.faqs.length > 0) {
        const faqEntities = article.faqs
          .filter(f => f && f.q && f.a)
          .map(f => ({
            '@type': 'Question',
            name: stripHtmlTags(f.q),
            acceptedAnswer: {
              '@type': 'Answer',
              text: stripHtmlTags(f.a)
            }
          }));
        if (faqEntities.length > 0) {
          graph.push({
            '@type': 'FAQPage',
            mainEntity: faqEntities
          });
        }
      }

      const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': graph
      };

      html = html
        .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtmlText(title)}</title>`)
        .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="description" content="${escapeHtmlAttr(desc)}">`)
        .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, () => `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}">`)
        .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:title" content="${escapeHtmlAttr(title)}">`)
        .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:description" content="${escapeHtmlAttr(desc)}">`)
        .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}">`)
        .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:image" content="${escapeHtmlAttr(coverAbs)}">`)
        .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:title" content="${escapeHtmlAttr(title)}">`)
        .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:description" content="${escapeHtmlAttr(desc)}">`)
        .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:image" content="${escapeHtmlAttr(coverAbs)}">`)
        .replace('<!-- SEO_SCHEMA_JSONLD -->', () => `<script type="application/ld+json">${safeJsonLd(jsonLd)}</script>`)
        .replace('<!-- SSR_PRELOAD_IMAGE -->', () => postPreloadHtml)
        .replace('<!-- SSR_INITIAL_DATA -->', () => `<script id="ssrInitialData" type="application/json">${safeJsonLd(ssrPostPayload)}</script>`)
        .replace(/<article class="post-main-content">/i, () => `<article class="post-main-content" data-ssr-slug="${escapeHtmlAttr(canonicalSlug)}" data-ssr-lang="vi">`)
        .replace(/<li[^>]*\bid="postBreadcrumbTitle"[^>]*>[\s\S]*?<\/li>/i, () => `<li id="postBreadcrumbTitle" class="active">${escapeHtmlText(article.title)}</li>`)
        .replace(/<span[^>]*\bid="postCategoryBadge"[^>]*>[\s\S]*?<\/span>/i, () => `<span class="post-header-badge" id="postCategoryBadge">${escapeHtmlText(article.categoryName || 'Phối Đồ Tiểu Thư')}</span>`)
        .replace(/<h1[^>]*\bid="postTitle"[^>]*>[\s\S]*?<\/h1>/i, () => `<h1 class="post-main-title" id="postTitle" style="font-family:var(--font-display);">${escapeHtmlText(article.title)}</h1>`)
        .replace(/<span[^>]*\bid="postPublishDate"[^>]*>[\s\S]*?<\/span>/i, () => `<span id="postPublishDate">${escapeHtmlText(publishDate)}</span>`)
        .replace(/<span[^>]*\bid="postAuthor"[^>]*>[\s\S]*?<\/span>/i, () => `<span id="postAuthor">${escapeHtmlText(authorName)}</span>`)
        .replace(/<span[^>]*\bid="postReadTime"[^>]*>[\s\S]*?<\/span>/i, () => `<span id="postReadTime">${escapeHtmlText(article.readTime || '3 phút đọc')}</span>`)
        .replace(/<span[^>]*\bid="postViews"[^>]*>[\s\S]*?<\/span>/i, () => `<span id="postViews">${escapeHtmlText(article.views || 250)}</span>`)
        .replace(/<img id="postCoverImg"[^>]*>/i, () => `<img id="postCoverImg" src="${escapeHtmlAttr(coverRoot)}"${coverSrcset} alt="${escapeHtmlAttr(article.title)}" width="720" height="450" fetchpriority="high" decoding="async">`)
        .replace('<!-- SSR_POST_TOC -->', () => tocHtml)
        .replace(/<div class="post-body-text" id="postContentBody">[\s\S]*?<\/div>/i, () => `<div class="post-body-text" id="postContentBody">\n${contentWithIds}\n                </div>`)
        .replace(/<strong id="postAuthorBioName">[\s\S]*?<\/strong>/i, () => `<strong id="postAuthorBioName">${escapeHtmlText(authorName)}</strong>`)
        .replace(/<span id="postAuthorUpdatedDate">[\s\S]*?<\/span>/i, () => `<span id="postAuthorUpdatedDate">${escapeHtmlText(updatedDate || publishDate || '2026-12-29')}</span>`)
        .replace(/<div id="postTagsList"[^>]*><\/div>/i, () => `<div id="postTagsList" style="display:flex; gap:8px; flex-wrap:wrap;">${tagsHtml}</div>`)
        .replace(/<div id="relatedArticlesList"[^>]*><\/div>/i, () => `<div id="relatedArticlesList" style="display:flex; flex-direction:column; gap:16px;">${relatedHtml}</div>`);
      if (featuredProduct) {
        const fpSlug = getProductSlug(featuredProduct);
        const fpImg160 = toVariantImg(featuredProduct.image || '/tai-nguyen/products/coquette-1.webp', 160);
        html = html
          .replace(/<div class="post-shoppable-box" id="postShoppableBox" style="display:none;">/i, () => `<div class="post-shoppable-box" id="postShoppableBox" style="display:flex;">`)
          .replace(/<img id="shoppableImg"[^>]*>/i, () => `<img id="shoppableImg" src="${escapeHtmlAttr(fpImg160)}" alt="${escapeHtmlAttr(featuredProduct.name)}" width="120" height="120" loading="lazy" decoding="async">`)
          .replace(/<(?:h2|h4)[^>]*\bid="shoppableName"[^>]*>[\s\S]*?<\/(?:h2|h4)>/i, () => `<h2 id="shoppableName" class="shoppable-title">${escapeHtmlText(featuredProduct.name)}</h2>`)
          .replace(/<div class="post-shoppable-price" id="shoppablePrice">[\s\S]*?<\/div>/i, () => `<div class="post-shoppable-price" id="shoppablePrice">${escapeHtmlText(fmtVnd(featuredProduct.price))}</div>`)
          .replace(/<a id="shoppableDetailLink" href="[^"]*"/i, () => `<a id="shoppableDetailLink" href="/san-pham/${encodeURIComponent(fpSlug)}"`);
      }
    }

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    return res.status(200).send(html);
  } catch (err) {
    console.error('SSR Post Error:', err);
    return res.status(500).send('Internal Server Error');
  }
}

app.get(['/san-pham/:slug', '/product', '/product.html', '/api/ssr/product', '/api/ssr/product/:slug'], renderProductHtml);
app.get(['/blog/:slug', '/post', '/post.html', '/api/ssr/post', '/api/ssr/post/:slug'], renderPostHtml);
app.renderProductHtml = renderProductHtml;
app.renderPostHtml = renderPostHtml;

// POST /api/content
app.post('/api/content', (req, res) => {
  const currentData = readContent() || {};
  const updatedContent = req.body;

  if (!updatedContent || typeof updatedContent !== 'object') {
    return res.status(400).json({ error: 'Dữ liệu không hợp lệ.' });
  }

  const mergedData = {
    ...currentData,
    ...updatedContent,
    adminAuth: currentData.adminAuth || { username: 'admin', password: '123' },
    orders: currentData.orders || []
  };

  const saved = saveContent(mergedData);
  if (saved) {
    res.json({ success: true, message: 'Lưu thay đổi thành công!', updatedAt: mergedData.updatedAt });
  } else {
    res.status(500).json({ error: 'Không thể lưu dữ liệu.' });
  }
});

// POST /api/upload
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'Chưa có tệp ảnh nào được gửi lên.' });
  }
  const relativeUrl = `tai-nguyen/${req.file.filename}`;
  res.json({
    success: true,
    message: 'Tải ảnh lên thành công!',
    url: relativeUrl,
    filename: req.file.filename,
    size: req.file.size
  });
});

// POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const data = readContent();
  const auth = (data && data.adminAuth) ? data.adminAuth : { username: 'admin', password: '123' };

  if (username === auth.username && password === auth.password) {
    const token = 'kc_admin_' + Buffer.from(`${username}:${Date.now()}`).toString('base64');
    return res.json({
      success: true,
      message: 'Đăng nhập thành công!',
      token,
      user: { username }
    });
  }

  res.status(401).json({ success: false, error: 'Tên đăng nhập hoặc mật khẩu không chính xác.' });
});

// POST /api/auth/change-password
app.post('/api/auth/change-password', (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const data = readContent();
  if (!data) return res.status(500).json({ error: 'Lỗi hệ thống.' });

  const auth = data.adminAuth || { username: 'admin', password: '123' };
  if (auth.password !== currentPassword) {
    return res.status(400).json({ error: 'Mật khẩu hiện tại không đúng!' });
  }

  if (!newPassword || newPassword.length < 3) {
    return res.status(400).json({ error: 'Mật khẩu mới phải có ít nhất 3 ký tự.' });
  }

  data.adminAuth.password = newPassword;
  saveContent(data);
  res.json({ success: true, message: 'Đổi mật khẩu thành công!' });
});

// GET /api/backup
app.get('/api/backup', requireAdminToken, (req, res) => {
  const data = readContent();
  if (!data) return res.status(500).json({ error: 'Không thể đọc dữ liệu sao lưu.' });
  
  res.setHeader('Content-Disposition', `attachment; filename=kittencharm-backup-${new Date().toISOString().slice(0, 10)}.json`);
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(data, null, 2));
});

// POST /api/restore
app.post('/api/restore', requireAdminToken, (req, res) => {
  const restoredData = req.body;
  if (!restoredData || !restoredData.general || !restoredData.menu) {
    return res.status(400).json({ error: 'Tệp sao lưu không đúng định dạng chuẩn của Kitten Charm CMS.' });
  }

  const saved = saveContent(restoredData);
  if (saved) {
    res.json({ success: true, message: 'Khôi phục toàn bộ dữ liệu thành công!' });
  } else {
    res.status(500).json({ error: 'Không thể khôi phục dữ liệu.' });
  }
});

// ---------------- CATEGORIES CRUD ----------------
app.get('/api/categories', (req, res) => {
  const data = readContent();
  res.json({ success: true, data: data?.categories || [] });
});

app.post('/api/categories', (req, res) => {
  const data = readContent();
  if (!data) return res.status(500).json({ error: 'Lỗi đọc dữ liệu.' });
  if (!data.categories) data.categories = [];

  const category = req.body;
  if (!category.name) {
    return res.status(400).json({ error: 'Tên danh mục không được để trống.' });
  }

  if (!category.id) {
    category.id = 'cat_' + Date.now();
  }
  if (!category.slug) {
    category.slug = category.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
  }

  const index = data.categories.findIndex(c => c.id === category.id);
  if (index >= 0) {
    data.categories[index] = { ...data.categories[index], ...category };
  } else {
    data.categories.push(category);
  }

  saveContent(data);
  res.json({ success: true, message: 'Lưu danh mục thành công!', category });
});

app.delete('/api/categories/:id', (req, res) => {
  const { id } = req.params;
  const data = readContent();
  if (!data || !data.categories) return res.status(404).json({ error: 'Không tìm thấy danh mục.' });

  data.categories = data.categories.filter(c => c.id !== id);
  saveContent(data);
  res.json({ success: true, message: 'Đã xóa danh mục.' });
});

// ---------------- PRODUCTS (CATALOG & DETAIL) ----------------
app.get('/api/products', (req, res) => {
  const data = readContent();
  if (!data || !data.menu || !data.menu.items) {
    return res.status(500).json({ error: 'Không thể đọc dữ liệu sản phẩm.' });
  }

  let items = [...data.menu.items];
  const { category, search, sort, featured } = req.query;

  // Filter by category
  if (category && category !== 'all') {
    items = items.filter(i => i.categoryId === category || i.tag?.includes(category));
  }

  // Filter by search keyword
  if (search) {
    const q = search.toLowerCase().trim();
    items = items.filter(i => 
      i.name.toLowerCase().includes(q) || 
      (i.description && i.description.toLowerCase().includes(q)) ||
      (i.tag && i.tag.toLowerCase().includes(q))
    );
  }

  // Filter by featured
  if (featured === 'true') {
    items = items.filter(i => i.isFeatured);
  }

  // Sort
  if (sort === 'price-asc') {
    items.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    items.sort((a, b) => b.price - a.price);
  } else if (sort === 'name-asc') {
    items.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  } else if (sort === 'rating-desc') {
    items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  res.json({
    success: true,
    total: items.length,
    data: items,
    categories: data.categories || []
  });
});

// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const data = readContent();
  if (!data || !data.menu || !data.menu.items) {
    return res.status(500).json({ error: 'Không thể đọc dữ liệu sản phẩm.' });
  }

  const product = data.menu.items.find(i => i.id === id || getProductSlug(i) === id);
  if (!product) {
    return res.status(404).json({ error: 'Không tìm thấy sản phẩm.' });
  }

  // Related products (same category or active items)
  const related = data.menu.items
    .filter(i => i.id !== product.id && i.status !== 'inactive' && (!product.categoryId || i.categoryId === product.categoryId || true))
    .slice(0, 4);

  res.json({
    success: true,
    data: product,
    related,
    categories: data.categories || [],
    paymentConfig: data.paymentConfig,
    shippingConfig: data.shippingConfig
  });
});

// POST /api/products (Create / Update product)
app.post('/api/products', (req, res) => {
  const data = readContent();
  if (!data) return res.status(500).json({ error: 'Lỗi đọc dữ liệu.' });
  if (!data.menu) data.menu = { items: [] };
  if (!data.menu.items) data.menu.items = [];

  const product = req.body;
  if (!product.name || !product.price) {
    return res.status(400).json({ error: 'Tên sản phẩm và giá bán là bắt buộc.' });
  }

  if (!product.id) {
    product.id = 'prod_' + Date.now();
  }
  if (!product.slug) {
    product.slug = slugifyVi(product.name);
  }

  const index = data.menu.items.findIndex(i => i.id === product.id);
  if (index >= 0) {
    data.menu.items[index] = { ...data.menu.items[index], ...product };
  } else {
    data.menu.items.push(product);
  }

  saveContent(data);
  res.json({ success: true, message: 'Lưu sản phẩm thành công!', product });
});

// DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const data = readContent();
  if (!data || !data.menu || !data.menu.items) return res.status(404).json({ error: 'Không tìm thấy sản phẩm.' });

  data.menu.items = data.menu.items.filter(i => i.id !== id);
  saveContent(data);
  res.json({ success: true, message: 'Đã xóa sản phẩm trang sức.' });
});

// ---------------- ARTICLES & BLOG CRUD ----------------
app.get('/api/blog-categories', (req, res) => {
  const data = readContent();
  res.json({ success: true, data: data?.blogCategories || [] });
});

app.get('/api/articles', (req, res) => {
  const data = readContent();
  let articles = data?.articles ? [...data.articles] : [];
  const { category, search } = req.query;

  if (category && category !== 'all') {
    articles = articles.filter(a => a.categoryId === category || a.slug === category);
  }

  if (search) {
    const q = search.toLowerCase().trim();
    articles = articles.filter(a => 
      a.title.toLowerCase().includes(q) ||
      (a.excerpt && a.excerpt.toLowerCase().includes(q)) ||
      (a.content && a.content.toLowerCase().includes(q))
    );
  }

  res.json({
    success: true,
    total: articles.length,
    data: articles,
    categories: data?.blogCategories || []
  });
});

app.get('/api/articles/:idOrSlug', (req, res) => {
  const { idOrSlug } = req.params;
  const data = readContent();
  const articles = data?.articles || [];

  const article = articles.find(a => a.id === idOrSlug || a.slug === idOrSlug);
  if (!article) {
    return res.status(404).json({ error: 'Không tìm thấy bài viết.' });
  }

  // Increment views
  article.views = (article.views || 0) + 1;
  saveContent(data);

  // Related articles (same category)
  const related = articles
    .filter(a => a.id !== article.id && (!article.categoryId || a.categoryId === article.categoryId))
    .slice(0, 3);

  // Featured product in article if any
  let featuredProduct = null;
  if (article.featuredProductId && data.menu?.items) {
    featuredProduct = data.menu.items.find(p => p.id === article.featuredProductId) || null;
  }

  res.json({
    success: true,
    data: article,
    related,
    featuredProduct,
    categories: data?.blogCategories || []
  });
});

app.post('/api/articles', (req, res) => {
  const data = readContent();
  if (!data) return res.status(500).json({ error: 'Lỗi đọc dữ liệu.' });
  if (!data.articles) data.articles = [];

  const article = req.body;
  if (!article.title) {
    return res.status(400).json({ error: 'Tiêu đề bài viết không được để trống.' });
  }

  if (!article.id) {
    article.id = 'art_' + Date.now();
  }
  if (!article.slug) {
    article.slug = article.title
      .toLowerCase()
      .replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/g, '-')
      .replace(/-+/g, '-');
  }
  if (!article.publishDate) {
    article.publishDate = new Date().toISOString().slice(0, 10);
  }

  const index = data.articles.findIndex(a => a.id === article.id);
  if (index >= 0) {
    data.articles[index] = { ...data.articles[index], ...article };
  } else {
    data.articles.unshift(article);
  }

  saveContent(data);
  res.json({ success: true, message: 'Lưu bài viết thành công!', article });
});

app.delete('/api/articles/:id', (req, res) => {
  const { id } = req.params;
  const data = readContent();
  if (!data || !data.articles) return res.status(404).json({ error: 'Không tìm thấy bài viết.' });

  data.articles = data.articles.filter(a => a.id !== id);
  saveContent(data);
  res.json({ success: true, message: 'Đã xóa bài viết.' });
});

// ---------------- VOUCHER CHECK ----------------
app.post('/api/voucher/apply', (req, res) => {
  const { code, subtotal } = req.body;
  if (!code) {
    return res.status(400).json({ error: 'Vui lòng cung cấp mã voucher.' });
  }

  const data = readContent();
  const vouchers = data?.vouchers || [];
  const found = vouchers.find(v => v.code.toUpperCase() === code.trim().toUpperCase());

  if (!found) {
    return res.status(404).json({ success: false, error: 'Mã giảm giá không tồn tại hoặc đã hết hạn.' });
  }

  let discountAmount = 0;
  if (found.discountPercent) {
    discountAmount = Math.round((subtotal * found.discountPercent) / 100);
  } else if (found.discountFixed) {
    discountAmount = found.discountFixed;
  }

  res.json({
    success: true,
    voucher: {
      code: found.code,
      description: found.description,
      discountAmount: Math.min(discountAmount, subtotal)
    }
  });
});

// ---------------- ORDERS (Đặt bánh & Giỏ hàng đa món) ----------------
app.post('/api/orders', (req, res) => {
  const {
    customerName,
    phone,
    address,
    district,
    note,
    paymentMethod,
    items,
    subtotal,
    shippingFee,
    discount,
    comboDiscount,
    comboFreeDescription,
    total,
    voucherCode
  } = req.body;

  if (!customerName || !phone) {
    return res.status(400).json({ error: 'Vui lòng cung cấp họ tên và số điện thoại.' });
  }

  const data = readContent();
  if (!data.orders) data.orders = [];

  const calculatedSubtotal = Number(subtotal) || 0;
  const calculatedShipping = Number(shippingFee) || 0;
  const calculatedDiscount = Number(discount) || 0;
  const calculatedTotal = Number(total) || (calculatedSubtotal + calculatedShipping - calculatedDiscount);

  // Generate short readable order ID like MR-72819
  const randomSuffix = Math.floor(10000 + Math.random() * 90000);
  const orderId = `KC-${randomSuffix}`;

  const newOrder = {
    id: orderId,
    customerName,
    phone,
    address: address || '',
    district: district || 'Quận 7',
    note: note || '',
    paymentMethod: paymentMethod || 'cod',
    items: Array.isArray(items) ? items : [],
    subtotal: calculatedSubtotal,
    shippingFee: calculatedShipping,
    discount: calculatedDiscount,
    comboDiscount: Number(comboDiscount) || 0,
    comboFreeDescription: comboFreeDescription || '',
    total: calculatedTotal,
    voucherCode: voucherCode || '',
    status: 'pending', // pending -> baking -> delivering -> completed -> cancelled
    createdAt: new Date().toISOString()
  };

  data.orders.unshift(newOrder);
  saveContent(data);

  // VietQR Dynamic image url for bank transfer
  const vietQrUrl = `https://img.vietqr.io/image/VPB-1821004654-compact2.png?amount=${calculatedTotal}&addInfo=${encodeURIComponent(orderId)}&accountName=${encodeURIComponent("NGUYEN NGOC CAM VAN")}`;

  res.json({
    success: true,
    message: 'Đặt hàng thành công! Kitten Charm sẽ gọi lại xác nhận ngay.',
    orderId: newOrder.id,
    order: newOrder,
    vietQrUrl
  });
});

// GET /api/orders (Admin listing)
app.get('/api/orders', requireAdminToken, (req, res) => {
  const data = readContent();
  res.json({ success: true, orders: (data && data.orders) ? data.orders : [] });
});

// GET /api/orders/track (Customer tracking by phone or order ID)
app.get('/api/orders/track', (req, res) => {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ error: 'Vui lòng cung cấp số điện thoại hoặc mã đơn hàng.' });
  }

  const cleanQuery = query.trim().toUpperCase();
  const cleanPhone = query.trim().replace(/[^0-9]/g, '');

  const data = readContent();
  const allOrders = data?.orders || [];

  const matched = allOrders.filter(o => {
    const oId = (o.id || '').toUpperCase();
    const oPhone = (o.phone || '').replace(/[^0-9]/g, '');
    return oId === cleanQuery || (cleanPhone.length >= 7 && oPhone.includes(cleanPhone));
  });

  res.json({
    success: true,
    query,
    count: matched.length,
    orders: matched
  });
});

// GET /api/orders/:id
app.get('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const data = readContent();
  const order = data?.orders?.find(o => o.id === id);
  if (!order) {
    return res.status(404).json({ error: 'Không tìm thấy đơn hàng.' });
  }
  res.json({ success: true, order });
});

// POST /api/orders/:id/status
app.post('/api/orders/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const data = readContent();
  if (!data.orders) data.orders = [];

  const order = data.orders.find(o => o.id === id);
  if (order) {
    order.status = status;
    saveContent(data);
    return res.json({ success: true, message: 'Cập nhật trạng thái đơn hàng thành công!', order });
  }
  res.status(404).json({ error: 'Không tìm thấy đơn hàng.' });
});

// DELETE /api/orders/:id
app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const data = readContent();
  if (!data.orders) data.orders = [];

  data.orders = data.orders.filter(o => o.id !== id);
  saveContent(data);
  res.json({ success: true, message: 'Đã xóa đơn hàng.' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && (err.status === 400 || err.statusCode === 400) && 'body' in err) {
    return res.status(400).json({ success: false, error: 'Dữ liệu JSON không hợp lệ.' });
  }
  console.error('API Error:', err);
  res.status(500).json({ success: false, error: 'Đã xảy ra lỗi máy chủ nội bộ.' });
});

module.exports = app;
