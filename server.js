const express = require('express');
const path = require('path');
const app = require('./api/index.js');

const PORT = process.env.PORT || 3000;

// Block direct access to sensitive files and directories
app.use((req, res, next) => {
  const reqPath = (req.path || '').toLowerCase();
  const blockedExact = ['/server.js', '/vercel.json', '/package.json', '/package-lock.json', '/data'];
  const isBlocked =
    blockedExact.includes(reqPath) ||
    reqPath.startsWith('/data/') ||
    reqPath === '/docs' ||
    reqPath.startsWith('/docs/') ||
    reqPath === '/scripts' ||
    reqPath.startsWith('/scripts/') ||
    reqPath === '/.agents' ||
    reqPath.startsWith('/.agents/') ||
    reqPath === '/.git' ||
    reqPath.startsWith('/.git/');
  if (isBlocked) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
});

// Static serving with long-term cache for immutable assets
app.use('/tai-nguyen', express.static(path.join(__dirname, 'tai-nguyen'), {
  maxAge: '365d',
  immutable: true
}));
app.use('/admin', express.static(path.join(__dirname, 'admin')));

// Admin routes & assets fallback
app.get(['/admin', '/admin/'], (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

app.get(['/admin/login', '/admin/login.html'], (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'admin', 'login.html'));
});

app.get(['/admin.css', '/admin/admin.css'], (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/css; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'admin', 'admin.css'));
});

app.get(['/admin.js', '/admin/admin.js'], (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'admin', 'admin.js'));
});

// Serve root static files
app.get('/style.css', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/css; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'style.css'));
});

app.get('/app.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'app.js'));
});

app.get('/product.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'product.js'));
});

app.get('/cart.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'cart.js'));
});

app.get('/products.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'products.js'));
});

app.get('/i18n.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'i18n.js'));
});

app.get('/chat-widget.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'chat-widget.js'));
});

app.get('/blog.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'blog.js'));
});

app.get('/post.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'post.js'));
});

app.get('/order-tracking.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'order-tracking.js'));
});

app.get('/kc-icons.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'kc-icons.js'));
});

app.get('/cart-page.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'cart-page.js'));
});

// Serve minified storefront CSS/JS with static literal paths so Vercel NFT bundles them
app.get('/style.min.css', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'text/css; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'style.min.css'));
});

app.get('/kc-icons.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'kc-icons.min.js'));
});

app.get('/app.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'app.min.js'));
});

app.get('/product.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'product.min.js'));
});

app.get('/cart.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'cart.min.js'));
});

app.get('/cart-page.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'cart-page.min.js'));
});

app.get('/products.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'products.min.js'));
});

app.get('/i18n.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'i18n.min.js'));
});

app.get('/chat-widget.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'chat-widget.min.js'));
});

app.get('/blog.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'blog.min.js'));
});

app.get('/post.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'post.min.js'));
});

app.get('/order-tracking.min.js', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Type', 'application/javascript; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'order-tracking.min.js'));
});

app.get('/robots.txt', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'robots.txt'));
});

app.get('/llms.txt', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'llms.txt'));
});

function redirectKeepQuery(targetPath) {
  return (req, res) => {
    const qIdx = req.originalUrl.indexOf('?');
    const qs = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
    return res.redirect(301, targetPath + qs);
  };
}

app.get('/products.html', redirectKeepQuery('/products'));
app.get('/products', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'products.html'));
});

app.get('/san-pham/:slug', (req, res) => {
  return app.renderProductHtml(req, res);
});

app.get(['/product', '/product.html'], (req, res) => {
  return app.renderProductHtml(req, res);
});

app.get('/cart.html', redirectKeepQuery('/cart'));
app.get('/cart', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'cart.html'));
});

app.get('/blog.html', redirectKeepQuery('/blog'));
app.get('/blog', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'blog.html'));
});

app.get('/blog/:slug', (req, res) => {
  return app.renderPostHtml(req, res);
});

app.get(['/post', '/post.html'], (req, res) => {
  return app.renderPostHtml(req, res);
});

app.get(['/order-tracking.html', '/tracking', '/tracking.html'], redirectKeepQuery('/order-tracking'));
app.get('/order-tracking', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  res.sendFile(path.join(__dirname, 'order-tracking.html'));
});

app.get('/index.html', redirectKeepQuery('/'));

app.use(express.static(__dirname));

// Fallback for root /
app.get('/', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Catch-all 404 handler
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ success: false, error: 'Not Found' });
  }
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});

// Start server locally
if (require.main === module) {
  process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });

  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`💎 KITTEN CHARM JEWELRY CMS SERVER RUNNING!`);
    console.log(`👉 Trang chủ khách xem : http://localhost:${PORT}`);
    console.log(`👉 Trang quản trị (CMS): http://localhost:${PORT}/admin`);
    console.log(`🔐 Tài khoản mặc định : admin / 123`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
