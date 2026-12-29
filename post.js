// Kitten Charm - Article Detail Controller
let currentArticle = null;
let currentFeaturedProduct = null;
let isInitialPostRender = true;

document.addEventListener('DOMContentLoaded', () => {
    initPostDetail();
    setupPostEvents();
    updateCartBadge();
});

function formatCurrency(amount) {
    if (isNaN(amount)) return '0đ';
    if (window.KittenI18n && window.KittenI18n.formatMoney) return window.KittenI18n.formatMoney(amount);
    return Number(amount).toLocaleString('vi-VN') + 'đ';
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 3500);
}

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
    return /^(https?:\/\/|data:|\/)/i.test(url) ? url : '/' + url.replace(/^\/+/, '');
}

function slugifyHeadingVi(str) {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function bindTocToggle() {
    const toggleBtn = document.getElementById('postTocToggle');
    const tocList = document.getElementById('postTocList');
    if (!toggleBtn || !tocList) return;
    toggleBtn.onclick = () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') !== 'false';
        const nextExpanded = !isExpanded;
        toggleBtn.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
        tocList.style.display = nextExpanded ? '' : 'none';
        const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
        toggleBtn.textContent = nextExpanded ? (isEn ? 'Hide' : 'Thu gọn') : (isEn ? 'Show' : 'Mở rộng');
    };
}

function buildClientToc(bodyEl) {
    if (!bodyEl) return;
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const existingToc = document.getElementById('postToc');
    if (existingToc) existingToc.remove();

    const headings = Array.from(bodyEl.querySelectorAll('h2, h3'));
    if (headings.length < 2) return;

    const usedIds = new Map();
    const listItems = headings.map((h, idx) => {
        const text = (h.textContent || '').trim();
        if (!text) return null;
        let id = h.getAttribute('id') || '';
        if (!id) {
            const base = slugifyHeadingVi(text) || `section-${idx + 1}`;
            const count = (usedIds.get(base) || 0) + 1;
            usedIds.set(base, count);
            id = count === 1 ? base : `${base}-${count}`;
            h.setAttribute('id', id);
        }
        return { level: h.tagName === 'H3' ? 3 : 2, id, text };
    }).filter(Boolean);

    if (listItems.length < 2) return;
    const nav = document.createElement('nav');
    nav.className = 'post-toc';
    nav.id = 'postToc';
    nav.setAttribute('aria-label', isEn ? 'Table of contents' : 'Mục lục bài viết');
    nav.innerHTML = `
        <div class="post-toc-header">
            <span class="post-toc-title"><i class="fas fa-list-ul"></i> ${isEn ? 'Table of Contents' : 'Mục lục bài viết'}</span>
            <button type="button" class="post-toc-toggle" id="postTocToggle" aria-expanded="true" aria-controls="postTocList">${isEn ? 'Hide' : 'Thu gọn'}</button>
        </div>
        <ol class="post-toc-list" id="postTocList">
            ${listItems.map(item => `<li${item.level === 3 ? ' class="toc-subitem"' : ''}><a href="#${item.id}"></a></li>`).join('')}
        </ol>
    `;
    const anchors = nav.querySelectorAll('a');
    listItems.forEach((item, i) => { if (anchors[i]) anchors[i].textContent = item.text; });
    bodyEl.parentNode.insertBefore(nav, bodyEl);
    bindTocToggle();
}

function toThumb160(url) {
    const normalized = normImg(url);
    if (/^\/tai-nguyen\/products\/((?:coquette|nova|seashell|twin|velvet)-\d+)\.webp$/i.test(normalized)) {
        return normalized.replace(/\.webp$/i, '-160.webp');
    }
    return normalized;
}

async function initPostDetail() {
    const params = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/^\/blog\/([^/?#]+)/);
    const postParam = pathMatch ? decodeURIComponent(pathMatch[1]) : (params.get('id') || params.get('slug') || 'art_1');

    let loaded = false;
    const ssrEl = document.getElementById('ssrInitialData');
    if (ssrEl && ssrEl.textContent) {
        try {
            const ssrData = JSON.parse(ssrEl.textContent);
            if (ssrData && ssrData.general) window.__KC_SITE_CONTENT__ = { general: ssrData.general };
            if (ssrData?.article && (ssrData.article.id === postParam || ssrData.article.slug === postParam)) {
                currentArticle = ssrData.article;
                currentFeaturedProduct = ssrData.featuredProduct || null;
                window._currentRelatedArticles = ssrData.related || [];
                renderArticle(currentArticle, ssrData.related || []);
                loaded = true;
            }
        } catch (e) {}
    }

    if (!loaded) {
        try {
            const res = await fetch(`/api/articles/${encodeURIComponent(postParam)}`);
            if (res.ok) {
                const json = await res.json();
                currentArticle = json.data;
                currentFeaturedProduct = json.featuredProduct;
                window._currentRelatedArticles = json.related || [];
                renderArticle(currentArticle, json.related || []);
                loaded = true;
            }
        } catch (e) {}
    }

    if (!loaded) {
        try {
            const res = await fetch('/data/content.json');
            if (res.ok) {
                const data = await res.json();
                currentArticle = (data.articles || []).find(a => a.id === postParam || a.slug === postParam) || data.articles?.[0];
                if (currentArticle?.featuredProductId) {
                    currentFeaturedProduct = (data.menu?.items || []).find(p => p.id === currentArticle.featuredProductId) || null;
                }
                const related = (data.articles || []).filter(a => a.id !== currentArticle?.id).slice(0, 3);
                window._currentRelatedArticles = related;
                renderArticle(currentArticle, related);
            }
        } catch (e) {}
    }
}

function renderArticle(rawArt, related) {
    if (!rawArt) return;
    window._currentRelatedArticles = related;
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const art = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedArticle(rawArt) : rawArt;
    const articleEl = document.querySelector('article.post-main-content');
    const canHydrateSsr = Boolean(
        isInitialPostRender && !isEn && articleEl &&
        articleEl.getAttribute('data-ssr-slug') === (rawArt.slug || rawArt.id) &&
        articleEl.getAttribute('data-ssr-lang') === 'vi'
    );
    isInitialPostRender = false;

    if (!canHydrateSsr) {
        document.title = `${art.title} - Kitten Charm`;
        const bc = document.getElementById('postBreadcrumbTitle'); if (bc) bc.textContent = art.title;
        const cat = document.getElementById('postCategoryBadge'); if (cat) cat.textContent = art.categoryName || 'Kitten Charm';
        const tEl = document.getElementById('postTitle'); if (tEl) tEl.textContent = art.title;
        const dEl = document.getElementById('postPublishDate'); if (dEl) dEl.textContent = art.publishDate || '';
        const aEl = document.getElementById('postAuthor'); if (aEl) aEl.textContent = art.author || 'Kitten Charm';
        const rEl = document.getElementById('postReadTime'); if (rEl) rEl.textContent = art.readTime || '3 phút đọc';
        const vEl = document.getElementById('postViews'); if (vEl) vEl.textContent = art.views || 250;
        const coverImg = document.getElementById('postCoverImg');
        if (coverImg && art.coverImage) {
            const norm = normImg(art.coverImage);
            if (coverImg.getAttribute('src') !== norm) coverImg.src = norm;
            coverImg.alt = art.title;
        }
        const body = document.getElementById('postContentBody');
        if (body) {
            body.innerHTML = art.content || '';
            buildClientToc(body);
        }
        const bioName = document.getElementById('postAuthorBioName');
        if (bioName) bioName.textContent = art.author || 'Kitten Charm Journal';
        const bioDate = document.getElementById('postAuthorUpdatedDate');
        if (bioDate) bioDate.textContent = art.updatedDate || art.publishDate || '2026-12-29';
    } else {
        bindTocToggle();
    }

    const shopBox = document.getElementById('postShoppableBox');
    if (shopBox && currentFeaturedProduct) {
        const tProd = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(currentFeaturedProduct) : currentFeaturedProduct;
        if (!canHydrateSsr) {
            shopBox.style.display = 'flex';
            document.getElementById('shoppableImg').src = toThumb160(currentFeaturedProduct.image);
            document.getElementById('shoppableName').textContent = tProd.name;
            document.getElementById('shoppablePrice').textContent = formatCurrency(currentFeaturedProduct.price);
            const link = document.getElementById('shoppableDetailLink');
            link.href = `/san-pham/${currentFeaturedProduct.slug || currentFeaturedProduct.id}`;
            link.textContent = isEn ? 'View Piece' : 'Xem chi tiết';
        }
        const addBtn = document.getElementById('shoppableAddCartBtn');
        if (addBtn) {
            if (!canHydrateSsr) {
                addBtn.innerHTML = `<i class="fas fa-shopping-bag"></i> <span>${isEn ? 'Add to Bag' : 'Thêm vào túi'}</span>`;
            }
            addBtn.onclick = () => {
                addToCartQuick(currentFeaturedProduct);
                showToast(isEn ? `Added ${tProd.name} to bag!` : `Đã thêm ${currentFeaturedProduct.name} vào túi đồ!`);
                updateCartBadge();
            };
        }
    }

    if (canHydrateSsr) return;

    const tagsEl = document.getElementById('postTagsList');
    if (tagsEl && Array.isArray(art.tags)) {
        tagsEl.innerHTML = '';
        art.tags.forEach(t => {
            const span = document.createElement('span');
            span.style.cssText = 'background:#fde4ef; color:#9e1058; padding:4px 10px; border-radius:12px; font-size:0.8rem; font-weight:700;';
            span.textContent = `#${t}`;
            tagsEl.appendChild(span);
        });
    }

    const relEl = document.getElementById('relatedArticlesList');
    if (relEl && Array.isArray(related)) {
        relEl.innerHTML = '';
        related.forEach(rawR => {
            const r = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedArticle(rawR) : rawR;
            const item = document.createElement('div');
            item.style.cssText = 'display:flex; gap:12px; align-items:center;';
            item.innerHTML = `
                <img src="${toThumb160(r.coverImage)}" alt="${String(r.title || '').replace(/"/g, '&quot;')}" width="70" height="70" loading="lazy" decoding="async" style="width:70px; height:70px; object-fit:cover; border-radius:10px; flex-shrink:0;">
                <div>
                    <h3 style="font-size:0.92rem; margin:0 0 4px 0; line-height:1.4; font-weight:700;">
                        <a href="/blog/${rawR.slug || rawR.id}" style="color:#23141c; text-decoration:none;">${r.title}</a>
                    </h3>
                    <span style="font-size:0.75rem; color:#5d4850;"><i class="fas fa-calendar-alt"></i> ${r.publishDate}</span>
                </div>
            `;
            relEl.appendChild(item);
        });
    }
}

function trackGaEvent(eventName, params) {
    try {
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, params || {});
        }
    } catch (e) {}
}

function addToCartQuick(prod) {
    const f0 = prod.flavors?.[0];
    const flavor = typeof f0 === 'string' ? f0 : (f0?.name || 'Gold');
    try {
        const cart = JSON.parse(localStorage.getItem('kittencharm_cart_v1') || '[]');
        const ex = cart.find(c => c.id === prod.id && c.flavor === flavor);
        if (ex) ex.quantity += 1;
        else cart.push({ id: prod.id, name: prod.name, flavor, price: Number(prod.price), basePrice: Number(prod.price), quantity: 1, image: normImg(prod.image), toppings: [] });
        localStorage.setItem('kittencharm_cart_v1', JSON.stringify(cart));
    } catch (e) {}
    trackGaEvent('add_to_cart', {
        currency: 'VND',
        value: Number(prod.price) || 0,
        items: [{
            item_id: prod.id || prod.slug,
            item_name: prod.name,
            item_variant: flavor,
            price: Number(prod.price) || 0,
            quantity: 1
        }]
    });
}

function setupPostEvents() {
    const copyBtn = document.getElementById('btnCopyPostLink');
    if (copyBtn) copyBtn.onclick = () => {
        navigator.clipboard.writeText(window.location.href);
        showToast('Đã sao chép liên kết bài viết!');
    };
    const openMiniCartBtn = document.getElementById('openMiniCartBtn');
    if (openMiniCartBtn) openMiniCartBtn.onclick = () => window.location.href = '/cart';

    const detailLink = document.getElementById('shoppableDetailLink');
    if (detailLink) {
        detailLink.addEventListener('click', () => {
            trackGaEvent('blog_to_product_click', {
                article_slug: currentArticle?.slug || currentArticle?.id || '',
                target_url: detailLink.getAttribute('href') || '',
                link_location: 'shoppable_box'
            });
        });
    }

    const bodyEl = document.getElementById('postContentBody');
    if (bodyEl) {
        bodyEl.addEventListener('click', (e) => {
            const anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!anchor) return;
            const href = anchor.getAttribute('href') || '';
            if (href.startsWith('/san-pham/') || href === '/products' || href.startsWith('/products?')) {
                trackGaEvent('blog_to_product_click', {
                    article_slug: currentArticle?.slug || currentArticle?.id || '',
                    target_url: href,
                    link_text: (anchor.textContent || '').trim().slice(0, 80),
                    link_location: 'article_body'
                });
            }
        });
    }
}

window.addEventListener('languageChanged', () => {
    if (currentArticle) renderArticle(currentArticle, window._currentRelatedArticles);
});
