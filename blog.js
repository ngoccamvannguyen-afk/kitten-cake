// Kitten Charm - Style Journal Controller
let allArticles = [];
let allBlogCategories = [];
let activeBlogCategory = 'all';
let currentSearchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initBlog();
    setupBlogEvents();
    updateCartBadge();
});

function updateCartBadge() {
    const badge = document.getElementById('cartCountBadge');
    if (!badge) return;
    try {
        const cart = JSON.parse(localStorage.getItem('kittencharm_cart_v1') || '[]');
        const total = cart.reduce((s, i) => s + (Number(i.quantity) || 1), 0);
        badge.textContent = total;
        badge.style.display = total > 0 ? 'flex' : 'none';
    } catch (e) { badge.style.display = 'none'; }
}

function normImg(url) {
    if (!url) return '';
    return /^(https?:\/\/|data:|\/)/i.test(url) ? url : '/' + String(url).replace(/^\/+/, '');
}

function toVariantImg(url, size) {
    const normalized = normImg(url);
    if (/^\/tai-nguyen\/products\/((?:coquette|nova|seashell|twin|velvet)-\d+)\.webp$/i.test(normalized)) {
        return normalized.replace(/\.webp$/i, `-${size}.webp`);
    }
    return normalized;
}

async function initBlog() {
    let data = null;
    let localTime = 0;
    try {
        const raw = localStorage.getItem('kittencharm_site_data');
        if (raw) { data = JSON.parse(raw); localTime = parseInt(localStorage.getItem('kittencharm_site_data_time') || '0', 10); }
    } catch (e) {}

    try {
        if (!window.__KC_CONTENT_PROMISE__) {
            window.__KC_CONTENT_PROMISE__ = fetch('/api/content')
                .then(r => (r.ok ? r.json() : null))
                .then(j => { if (j && j.data) window.__KC_SITE_CONTENT__ = j.data; return j; })
                .catch(() => null);
        }
        const json = await window.__KC_CONTENT_PROMISE__;
        if (json && json.data && (!data || (json.updatedAt || 0) >= localTime)) data = json.data;
    } catch (e) {}

    if (!data) {
        try { const r = await fetch('/data/content.json'); if (r.ok) data = await r.json(); } catch (e) {}
    }

    if (data) {
        allBlogCategories = data.blogCategories || [];
        allArticles = data.articles || [];
        const cat = new URLSearchParams(window.location.search).get('category');
        if (cat) activeBlogCategory = cat;
        renderBlogCategories();
        applyBlogFilters();
    }
}

function renderBlogCategories() {
    const container = document.getElementById('blogCategoryChips');
    if (!container) return;
    const isEn = window.KittenI18n?.getLang() === 'en';
    const curLang = isEn ? 'en' : 'vi';
    const catSig = allBlogCategories.map(c => c.id).join(',');
    const allChip = container.querySelector('[data-category="all"]');

    if (container.getAttribute('data-lang') === curLang && container.getAttribute('data-cats') === catSig) {
        container.querySelectorAll('.category-chip:not([data-category="all"])').forEach(chip => {
            const cid = chip.getAttribute('data-category');
            chip.classList.toggle('active', activeBlogCategory === cid);
            chip.onclick = () => selectBlogCategory(cid);
        });
        if (allChip) {
            allChip.classList.toggle('active', activeBlogCategory === 'all');
            allChip.onclick = () => selectBlogCategory('all');
        }
        return;
    }

    container.setAttribute('data-lang', curLang);
    container.setAttribute('data-cats', catSig);
    container.querySelectorAll('.category-chip:not([data-category="all"])').forEach(el => el.remove());

    allBlogCategories.forEach(rawCat => {
        const cat = window.KittenI18n ? window.KittenI18n.getTranslatedBlogCategory(rawCat) : rawCat;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `category-chip ${activeBlogCategory === rawCat.id ? 'active' : ''}`;
        chip.setAttribute('data-category', rawCat.id);
        chip.innerHTML = `<i class="fas ${cat.icon || 'fa-gem'}"></i> ${cat.name}`;
        chip.onclick = () => selectBlogCategory(rawCat.id);
        container.appendChild(chip);
    });

    if (allChip) {
        allChip.classList.toggle('active', activeBlogCategory === 'all');
        allChip.onclick = () => selectBlogCategory('all');
    }
}

function selectBlogCategory(catId) {
    activeBlogCategory = catId;
    document.querySelectorAll('#blogCategoryChips .category-chip').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-category') === catId);
    });
    applyBlogFilters();
}

function resetBlogFilters() {
    activeBlogCategory = 'all';
    currentSearchQuery = '';
    const input = document.getElementById('blogSearchInput');
    if (input) input.value = '';
    document.querySelectorAll('#blogCategoryChips .category-chip').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-category') === 'all');
    });
    applyBlogFilters();
}

function applyBlogFilters() {
    let filtered = [...allArticles];
    if (activeBlogCategory && activeBlogCategory !== 'all') {
        filtered = filtered.filter(a => a.categoryId === activeBlogCategory);
    }
    if (currentSearchQuery.trim()) {
        const q = currentSearchQuery.toLowerCase().trim();
        filtered = filtered.filter(a =>
            (a.title || '').toLowerCase().includes(q) ||
            (a.excerpt || '').toLowerCase().includes(q) ||
            (a.content || '').toLowerCase().includes(q)
        );
    }
    renderFeaturedBanner(filtered);
    renderBlogGrid(filtered);
}

function renderFeaturedBanner(articles) {
    const banner = document.getElementById('featuredArticleBanner');
    if (!banner) return;
    if (articles.length === 0 || activeBlogCategory !== 'all' || currentSearchQuery.trim()) {
        banner.style.display = 'none';
        return;
    }
    const isEn = window.KittenI18n?.getLang() === 'en';
    const curLang = isEn ? 'en' : 'vi';
    const raw = articles[0];
    const featured = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedArticle(raw) : raw;
    const slug = raw.slug || raw.id;
    banner.style.display = 'block';
    // Keep pre-rendered banner intact when slug & language match (prevents CLS 0.55)
    if (banner.getAttribute('data-slug') === slug && banner.getAttribute('data-lang') === curLang && banner.children.length > 0) {
        return;
    }
    banner.setAttribute('data-slug', slug);
    banner.setAttribute('data-lang', curLang);
    const imgNorm = normImg(featured.coverImage);
    const img400 = toVariantImg(imgNorm, 400);
    const srcsetAttr = img400 !== imgNorm ? `srcset="${img400} 400w, ${imgNorm} 720w" sizes="(max-width: 768px) 92vw, 560px"` : '';
    banner.innerHTML = `
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); align-items:center;">
            <div style="height:320px; overflow:hidden;">
                <img src="${imgNorm}" ${srcsetAttr} alt="${featured.title}" width="720" height="720" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <div style="padding: 35px 30px;">
                <span class="post-header-badge"><i class="fas fa-crown"></i> ${isEn ? 'Featured Story' : 'Bài Viết Nổi Bật'}</span>
                <h2 style="font-family:var(--font-display); font-size:1.65rem; margin-bottom:12px; line-height:1.35;">
                    <a href="/blog/${slug}" style="color:#23141c; text-decoration:none;">${featured.title}</a>
                </h2>
                <div class="blog-meta" style="margin-bottom:14px;">
                    <span><i class="fas fa-calendar-alt"></i> ${featured.publishDate}</span>
                    <span><i class="fas fa-user-edit"></i> ${featured.author || 'Kitten Charm'}</span>
                    <span><i class="fas fa-clock"></i> ${featured.readTime || '3 min read'}</span>
                </div>
                <p style="font-size:0.95rem; color:#6b535f; line-height:1.6; margin-bottom:20px;">${featured.excerpt || ''}</p>
                <a href="/blog/${slug}" class="btn btn-primary" style="display:inline-flex;">${isEn ? 'Read Article' : 'Đọc tiếp bài viết'} <i class="fas fa-arrow-right" style="margin-left:6px;"></i></a>
            </div>
        </div>
    `;
}

function renderBlogGrid(articles) {
    const grid = document.getElementById('blogArticlesGrid');
    const emptyState = document.getElementById('noArticlesFound');
    if (!grid) return;
    if (articles.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    const isEn = window.KittenI18n?.getLang() === 'en';
    const curLang = isEn ? 'en' : 'vi';
    const isShowingBanner = activeBlogCategory === 'all' && !currentSearchQuery.trim() && articles.length > 1;
    const list = isShowingBanner ? articles.slice(1) : articles;
    if (emptyState) emptyState.style.display = 'none';

    const listSig = list.map(a => a.slug || a.id).join('|');
    if (grid.getAttribute('data-lang') === curLang && grid.getAttribute('data-sig') === listSig && grid.children.length === list.length) {
        return;
    }
    grid.setAttribute('data-lang', curLang);
    grid.setAttribute('data-sig', listSig);
    grid.innerHTML = '';

    list.forEach(rawArt => {
        const art = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedArticle(rawArt) : rawArt;
        const slug = rawArt.slug || rawArt.id;
        const imgNorm = normImg(art.coverImage);
        const img400 = toVariantImg(imgNorm, 400);
        const srcsetAttr = img400 !== imgNorm ? `srcset="${img400} 400w, ${imgNorm} 720w" sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 360px"` : '';
        const card = document.createElement('div');
        card.className = 'blog-card';
        card.setAttribute('data-slug', slug);
        card.innerHTML = `
            <div class="blog-card-img">
                <a href="/blog/${slug}" aria-hidden="true" tabindex="-1"><img src="${imgNorm}" ${srcsetAttr} alt="" width="720" height="720" loading="lazy"></a>
                <span class="blog-card-category">${art.categoryName || 'Kitten Charm'}</span>
            </div>
            <div class="blog-card-body">
                <div class="blog-meta">
                    <span><i class="fas fa-calendar-alt"></i> ${art.publishDate}</span>
                    <span><i class="fas fa-clock"></i> ${art.readTime || '3 min read'}</span>
                </div>
                <h3 class="blog-card-title"><a href="/blog/${slug}">${art.title}</a></h3>
                <p class="blog-card-excerpt">${art.excerpt || ''}</p>
                <div class="blog-card-footer">
                    <span style="font-size:0.8rem; color:#5d4850;"><i class="fas fa-eye"></i> ${art.views || 100} ${isEn ? 'views' : 'lượt xem'}</span>
                    <a href="/blog/${slug}" class="btn-read-more" aria-label="${isEn ? 'Read more:' : 'Đọc chi tiết:'} ${art.title.replace(/"/g, '&quot;')}">${isEn ? 'Read More' : 'Đọc chi tiết'} <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function setupBlogEvents() {
    const searchInput = document.getElementById('blogSearchInput');
    if (searchInput) {
        let t;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(t);
            t = setTimeout(() => { currentSearchQuery = e.target.value; applyBlogFilters(); }, 250);
        });
    }
    const openMiniCartBtn = document.getElementById('openMiniCartBtn');
    if (openMiniCartBtn) openMiniCartBtn.onclick = () => window.location.href = '/cart.html';
    window.addEventListener('languageChanged', () => { renderBlogCategories(); applyBlogFilters(); });
}
