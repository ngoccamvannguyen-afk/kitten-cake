#!/usr/bin/env node
/**
 * KittenCharmSEO Automated Verification Suite
 * Spawns local server.js on an ephemeral test port and verifies HTTP codes,
 * redirects, security blocks, robots.txt, llms.txt, sitemap.xml, SSR HTML,
 * AEO/GEO elements, Schema JSON-LD @graph, and clean brand/URL consistency.
 */
const http = require('http');
const { spawn } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const PORT = Number(process.env.SEO_VERIFY_PORT || 3096);

const srv = spawn(process.execPath, ['server.js'], {
  cwd: ROOT,
  env: { ...process.env, PORT: String(PORT) },
  stdio: ['ignore', 'pipe', 'pipe']
});

function req(p) {
  return new Promise((resolve, reject) => {
    const r = http.get(
      { host: '127.0.0.1', port: PORT, path: p, headers: { 'User-Agent': 'KittenCharmSEO-Verifier/1.0' } },
      (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (c) => (body += c));
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
      }
    );
    r.on('error', reject);
  });
}

function waitReady(tries = 40) {
  return req('/robots.txt').catch(() => {
    if (tries <= 0) throw new Error('Server failed to start on port ' + PORT);
    return new Promise((r) => setTimeout(r, 150)).then(() => waitReady(tries - 1));
  });
}

function parseJsonLds(html) {
  const out = [];
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    out.push(JSON.parse(m[1]));
  }
  return out;
}

(async () => {
  try {
    await waitReady();
    let passed = 0;
    let failed = 0;
    const assert = (cond, msg) => {
      if (cond) {
        console.log('PASS:', msg);
        passed++;
      } else {
        console.error('FAIL:', msg);
        failed++;
      }
    };

    // 1. 200 OK routes
    for (const u of [
      '/',
      '/products',
      '/blog',
      '/cart',
      '/order-tracking',
      '/san-pham/coquette-letter-edit',
      '/blog/bi-quyet-phoi-layer-day-chuyen-charm-chu-cai',
      '/robots.txt',
      '/sitemap.xml',
      '/llms.txt',
      '/style.min.css',
      '/post.min.js',
      '/api/products'
    ]) {
      const r = await req(u);
      assert(r.status === 200, `200 OK ${u} (got ${r.status})`);
    }

    // 2. 301 Redirects
    for (const [from, to] of [
      ['/index.html', '/'],
      ['/products.html?category=cat_necklace', '/products?category=cat_necklace'],
      ['/blog.html', '/blog'],
      ['/cart.html', '/cart'],
      ['/order-tracking.html', '/order-tracking'],
      ['/tracking', '/order-tracking']
    ]) {
      const r = await req(from);
      assert(r.status === 301 && r.headers.location === to, `301 ${from} -> ${to} (got ${r.status} loc=${r.headers.location})`);
    }

    // 3. Soft-404 fix & 410 Gone
    for (const u of ['/san-pham/khong-ton-tai-xyz', '/blog/khong-ton-tai-xyz']) {
      const r = await req(u);
      assert(r.status === 404, `404 ${u} (got ${r.status})`);
    }
    assert((await req('/product.html?id=menu_3')).status === 410, '410 /product.html?id=menu_3');

    // 4. Security blocks (403)
    for (const u of [
      '/data/content.json',
      '/docs/SEO_MASTER_ROADMAP_CHECKLIST.md',
      '/scripts/build-assets.js',
      '/.agents/skills/kitten-charm-seo/SKILL.md'
    ]) {
      const r = await req(u);
      assert(r.status === 403, `403 ${u} (got ${r.status})`);
    }

    // 5. robots.txt & llms.txt & sitemap.xml
    const robots = await req('/robots.txt');
    assert(!/Disallow:\s*\/cart/i.test(robots.body) && !/Disallow:\s*\/order-tracking/i.test(robots.body), 'robots.txt allows cart & order-tracking for noindex');
    assert(/GPTBot/i.test(robots.body) && /PerplexityBot/i.test(robots.body) && /ClaudeBot/i.test(robots.body), 'robots.txt explicitly allows AI bots');

    const llms = await req('/llms.txt');
    assert(llms.body.includes('Kitten Charm') && llms.body.includes('kittencharmvn'), 'llms.txt has brand and social info');

    const sm = await req('/sitemap.xml');
    const urlCount = (sm.body.match(/<url>/g) || []).length;
    const lastmodCount = (sm.body.match(/<lastmod>/g) || []).length;
    assert(!/\.html</.test(sm.body) && urlCount >= 16 && urlCount === lastmodCount, `sitemap.xml clean URLs + ${urlCount}/${lastmodCount} lastmod`);

    // 6. SSR Blog AEO/GEO & Schema
    const blogPost = await req('/blog/bi-quyet-phoi-layer-day-chuyen-charm-chu-cai');
    const blogGraph = parseJsonLds(blogPost.body)[0]?.['@graph'] || [];
    assert(
      blogPost.body.includes('<nav class="post-toc"') &&
        /<h2[^>]*id="/i.test(blogPost.body) &&
        blogPost.body.includes('class="post-quick-answer"') &&
        blogPost.body.includes('class="post-inline-figure"') &&
        blogPost.body.includes('wikipedia.org') &&
        blogPost.body.includes('class="post-author-bio"') &&
        !blogPost.body.includes('cat_giftset'),
      'Blog SSR HTML has TOC, heading IDs, Quick Answer, WebP figures, external link, Author Bio & no broken link'
    );
    assert(
      blogGraph.find((x) => x['@type'] === 'BlogPosting')?.author?.['@type'] === 'Person' &&
        blogGraph.some((x) => x['@type'] === 'FAQPage') &&
        blogGraph.some((x) => x['@type'] === 'BreadcrumbList'),
      'Blog JSON-LD valid @graph (BlogPosting Person + FAQPage + BreadcrumbList)'
    );

    // 6b. SSR verification for the 4 new P0 blog articles
    const p0Slugs = [
      'day-chuyen-chu-cai-a-z-chuan-tieu-thu',
      'qua-sinh-nhat-cho-ban-gai-duoi-400k',
      'qua-valentine-14-2-cho-ban-gai-phong-cach-tieu-thu',
      'qua-sinh-nhat-cho-ban-than-nu'
    ];
    for (const slug of p0Slugs) {
      const r = await req(`/blog/${slug}`);
      const g = parseJsonLds(r.body)[0]?.['@graph'] || [];
      const bodyMatch = r.body.match(/<div class="post-body-text" id="postContentBody">([\s\S]*?)<\/div>\s*<!--\s*Author/i)
        || r.body.match(/<div class="post-body-text" id="postContentBody">([\s\S]*?)<div class="post-author-bio"/i);
      const articleBody = bodyMatch ? bodyMatch[1] : r.body;
      const qaMatch = articleBody.match(/class="post-quick-answer"[\s\S]*?<p>([\s\S]*?)<\/p>/i);
      const qaWords = qaMatch
        ? qaMatch[1].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').trim().split(/\s+/).filter(Boolean).length
        : 0;
      const figs = Array.from(articleBody.matchAll(/<figure class="post-inline-figure">[\s\S]*?<img\b([^>]+)>/gi));
      const figsHaveDims = figs.length >= 2 && figs.every((m) => /\bwidth=/.test(m[1]) && /\bheight=/.test(m[1]));
      const noHtmlLinks = !/href="\/[^"]*\.html/i.test(articleBody);
      assert(
        r.status === 200 &&
          r.body.includes('<nav class="post-toc"') &&
          /<h2[^>]*id="/i.test(articleBody) &&
          qaWords >= 42 &&
          qaWords <= 55 &&
          figsHaveDims &&
          articleBody.includes('wikipedia.org') &&
          r.body.includes('class="post-author-bio"') &&
          noHtmlLinks &&
          g.find((x) => x['@type'] === 'BlogPosting')?.author?.['@type'] === 'Person' &&
          g.some((x) => x['@type'] === 'FAQPage') &&
          g.some((x) => x['@type'] === 'BreadcrumbList'),
        `P0 Blog SSR & Schema /blog/${slug} (status=${r.status}, qaWords=${qaWords}, figs=${figs.length}, dims=${figsHaveDims}, noHtml=${noHtmlLinks})`
      );
    }

    // 7. SSR Product FAQ & Schema
    const prod = await req('/san-pham/coquette-letter-edit');
    const prodGraph = parseJsonLds(prod.body)[0]?.['@graph'] || [];
    const prodNode = prodGraph.find((x) => x['@type'] === 'Product');
    assert(
      prod.body.includes('pdp-faq-section') &&
        prodNode?.material &&
        prodNode?.offers?.priceValidUntil &&
        prodNode?.offers?.shippingDetails &&
        prodNode?.offers?.hasMerchantReturnPolicy &&
        prodGraph.some((x) => x['@type'] === 'FAQPage'),
      'Product SSR FAQ & rich schema'
    );

    // 8. Home Schema & Social clean
    const home = await req('/');
    const homeGraph = parseJsonLds(home.body)[0]?.['@graph'] || [];
    assert(
      homeGraph.find((x) => x['@type'] === 'JewelryStore')?.sameAs?.includes('https://www.facebook.com/kittencharmvn/') &&
        homeGraph.find((x) => x['@type'] === 'WebSite')?.potentialAction?.['@type'] === 'SearchAction' &&
        !home.body.includes('61594490844705') &&
        !home.body.includes('kittencake7"'),
      'Home schema & social handles clean'
    );

    // 9. /products HTML vs /api/products JSON
    const productsPage = await req('/products');
    const prodPageGraph = parseJsonLds(productsPage.body)[0]?.['@graph'] || [];
    assert(
      productsPage.headers['content-type']?.includes('text/html') &&
        !productsPage.body.includes('Chandelier') &&
        !productsPage.body.includes('Baroque') &&
        prodPageGraph.some((x) => x['@type'] === 'FAQPage'),
      '/products serves HTML with clean meta & FAQPage schema'
    );
    const apiProducts = await req('/api/products');
    assert(apiProducts.headers['content-type']?.includes('application/json'), '/api/products returns JSON');

    console.log(`\nSUMMARY: ${passed} PASSED, ${failed} FAILED`);
    srv.kill();
    process.exit(failed > 0 ? 1 : 0);
  } catch (err) {
    console.error('Verifier error:', err);
    srv.kill();
    process.exit(1);
  }
})();
