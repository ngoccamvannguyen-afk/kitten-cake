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

// Kitten Charm - Products Catalog Controller
// Displays ALL categories & products dynamically from API / content.json (NO hardcoded whitelist filter!)
const FALLBACK_CATALOG_DATA = {
    categories: [
        { id: "cat_necklace", slug: "day-chuyen-charm", name: "Dây Chuyền Charm", icon: "fa-gem", badge: "Hot" },
        { id: "cat_earrings", slug: "khuyen-tai", name: "Khuyên Tai", icon: "fa-star", badge: "Sắp ra mắt" },
        { id: "cat_belly", slug: "khuyen-ron", name: "Khuyên Rốn", icon: "fa-sun", badge: "Sắp ra mắt" },
        { id: "cat_bracelet", slug: "vong-kieng-tay", name: "Vòng / Kiềng Tay", icon: "fa-heart", badge: "Sắp ra mắt" }
    ],
    menu: {
        items: [
            {
                id: "kc_1", slug: "coquette-letter-edit",
                name: "Coquette Letter Edit - Dây chuyền nơ mềm mại", tag: "🎀 Dây Chuyền Charm",
                categoryId: "cat_necklace", price: 340000, originalPrice: 420000,
                rating: 5.0, reviewsCount: 148, isFeatured: true, badge: "Best Seller • Coquette",
                description: "Thiết kế phối tầng tiểu thư cực ngọt với charm nơ vàng mảnh, trái tim pha lê hồng cắt facet và chữ cái đính đá lấp lánh.",
                image: "/tai-nguyen/products/coquette-1.webp", status: "active", inStock: "pre_order", stockStatus: "pre_order", isPreOrder: true,
                flavors: [{ name: "Gold", image: "/tai-nguyen/products/coquette-1.webp" }, { name: "Silver", image: "/tai-nguyen/products/coquette-1.webp" }]
            },
            {
                id: "kc_2", slug: "nova-oval-initial",
                name: "Nova Oval Initial - Charm oval xà cừ & chữ cái", tag: "✨ Dây Chuyền Charm",
                categoryId: "cat_necklace", price: 360000, originalPrice: 450000,
                rating: 5.0, reviewsCount: 132, isFeatured: true, badge: "It-Girl Pick • Luxury",
                description: "Mặt oval xà cừ thiên nhiên khắc tia sao ánh vàng sang chảnh, kết hợp charm ngôi sao mini và chữ cái đính đá CZ bắt sáng.",
                image: "/tai-nguyen/products/nova-1.webp", status: "active", inStock: "pre_order", stockStatus: "pre_order", isPreOrder: true,
                flavors: [{ name: "Gold", image: "/tai-nguyen/products/nova-1.webp" }, { name: "Silver", image: "/tai-nguyen/products/nova-1.webp" }]
            },
            {
                id: "kc_3", slug: "seashell-whisper",
                name: "Seashell Whisper - Dây chuyền xà cừ ánh ngọc", tag: "🐚 Dây Chuyền Charm",
                categoryId: "cat_necklace", price: 320000, originalPrice: 390000,
                rating: 4.9, reviewsCount: 96, isFeatured: true, badge: "Mermaid Glow",
                description: "Mặt vỏ sò xà cừ ánh ngũ sắc, điểm xuyết viên đá vuông hồng phấn và charm chữ cái đính đá trên dây mì vàng bóng mượt.",
                image: "/tai-nguyen/products/seashell-1.webp", status: "active", inStock: "pre_order", stockStatus: "pre_order", isPreOrder: true,
                flavors: [{ name: "Gold", image: "/tai-nguyen/products/seashell-1.webp" }, { name: "Silver", image: "/tai-nguyen/products/seashell-1.webp" }]
            },
            {
                id: "kc_4", slug: "twin-charm-duo",
                name: "Twin Charm Duo - Dây chuyền đôi charm chữ", tag: "💖 Dây Chuyền Charm",
                categoryId: "cat_necklace", price: 350000, originalPrice: 430000,
                rating: 5.0, reviewsCount: 114, isFeatured: true, badge: "Sparkle Duo",
                description: "Combo charm đôi siêu bắt sáng gồm trái tim vàng khảm đá hồng, charm ngôi sao pha lê và chữ cái đính đá CZ.",
                image: "/tai-nguyen/products/twin-1.webp", status: "active", inStock: "pre_order", stockStatus: "pre_order", isPreOrder: true,
                flavors: [{ name: "Gold", image: "/tai-nguyen/products/twin-1.webp" }, { name: "Silver", image: "/tai-nguyen/products/twin-1.webp" }]
            },
            {
                id: "kc_5", slug: "velvet-heart-letter",
                name: "Velvet Heart Letter - Dây chuyền tim hồng & chữ", tag: "💗 Dây Chuyền Charm",
                categoryId: "cat_necklace", price: 380000, originalPrice: 460000,
                rating: 5.0, reviewsCount: 165, isFeatured: true, badge: "Signature Gift",
                description: "Trái tim pha lê hồng ngọt ngào ôm vòng halo đính đá tựa hành tinh lấp lánh, phối cùng chữ cái thư pháp đính pha lê.",
                image: "/tai-nguyen/products/velvet-1.webp", status: "active", inStock: "pre_order", stockStatus: "pre_order", isPreOrder: true,
                flavors: [{ name: "Gold", image: "/tai-nguyen/products/velvet-1.webp" }, { name: "Silver", image: "/tai-nguyen/products/velvet-1.webp" }]
            }
        ]
    }
};

let allProducts = [];
let allCategories = [];
let activeCategory = 'all';
let currentSearchTerm = '';
let activePriceFilter = 'all';
let activeSort = 'default';

const ALPHABET_AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
let currentQuickItem = null;
let selectedFlavor = null;
let selectedFlavorObj = null;
let selectedQuickLetter = 'A';
let selectedQuickLetterStatus = 'pre_order';
let quickQuantity = 1;

function getNormalizedQuickLetterInventory(flavorObj, productObj) {
    const fallbackStatus = (productObj?.inStock === false || productObj?.stockStatus === 'out_of_stock')
        ? 'out_of_stock'
        : ((productObj?.stockStatus === 'in_stock' || productObj?.inStock === true) ? 'in_stock' : 'pre_order');
    const raw = (flavorObj && typeof flavorObj === 'object' && flavorObj.letterInventory && typeof flavorObj.letterInventory === 'object')
        ? flavorObj.letterInventory
        : {};
    const out = {};
    ALPHABET_AZ.forEach(l => {
        const val = raw[l];
        out[l] = (val === 'in_stock' || val === 'pre_order' || val === 'out_of_stock') ? val : fallbackStatus;
    });
    return out;
}

document.addEventListener('DOMContentLoaded', () => {
    initCatalog();
    setupEventListeners();
    updateCartBadge();
});

function formatCurrency(amount) {
    if (isNaN(amount)) return '0đ';
    return Number(amount).toLocaleString('vi-VN') + 'đ';
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 3500);
}

function updateCartBadge() {
    const badge = document.getElementById('cartCountBadge');
    if (!badge) return;
    try {
        const cart = JSON.parse(localStorage.getItem('kittencharm_cart_v1') || '[]');
        const totalCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
        badge.textContent = totalCount;
        badge.style.display = totalCount > 0 ? 'flex' : 'none';
    } catch (e) {
        badge.style.display = 'none';
    }
}

function parseUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    const q = params.get('q') || params.get('search');
    if (cat) activeCategory = cat;
    if (q) {
        currentSearchTerm = q;
        const searchInput = document.getElementById('catalogSearch');
        if (searchInput) searchInput.value = q;
    }
}

async function initCatalog() {
    parseUrlParams();
    let data = null;
    let localData = null;
    let localTime = 0;

    try {
        const raw = localStorage.getItem('kittencharm_site_data');
        if (raw) {
            localData = JSON.parse(raw);
            localTime = Number(localStorage.getItem('kittencharm_site_data_time')) || Number(localData?.updatedAt) || 0;
        }
    } catch (e) {}

    try {
        if (!window.__KC_CONTENT_PROMISE__) {
            window.__KC_CONTENT_PROMISE__ = fetch('/api/content')
                .then(res => (res.ok ? res.json() : null))
                .then(json => {
                    if (json && json.data) {
                        window.__KC_SITE_CONTENT__ = json.data;
                        return { data: json.data, updatedAt: json.updatedAt };
                    }
                    return null;
                })
                .catch(() => null);
        }
        const json = await window.__KC_CONTENT_PROMISE__;
        if (json && json.data) {
            const apiTime = Number(json.data?.updatedAt || json.updatedAt) || 0;
            data = (localData && localTime > apiTime) ? localData : json.data;
        }
    } catch (e) {}

    if (!data && localData) data = localData;
    if (!data) {
        try {
            const resLocal = await fetch('/data/content.json');
            if (resLocal.ok) data = await resLocal.json();
        } catch (e) {}
    }

    if (!data || !data.menu || !Array.isArray(data.menu.items) || data.menu.items.length === 0) {
        data = JSON.parse(JSON.stringify(FALLBACK_CATALOG_DATA));
    }

    allCategories = Array.isArray(data.categories) ? data.categories : [];
    allProducts = Array.isArray(data.menu?.items) ? data.menu.items : [];
    renderCategoryChips();
    applyFiltersAndRender();

    window.addEventListener('storage', (e) => {
        if (e.key === 'kittencharm_site_data' && e.newValue) {
            try {
                const updated = JSON.parse(e.newValue);
                allCategories = Array.isArray(updated.categories) ? updated.categories : [];
                allProducts = Array.isArray(updated.menu?.items) ? updated.menu.items : [];
                renderCategoryChips();
                applyFiltersAndRender();
            } catch (err) {}
        }
    });
}

function renderCategoryChips() {
    const container = document.getElementById('categoryChips');
    if (!container) return;

    const countAllEl = document.getElementById('chipCountAll');
    if (countAllEl) {
        countAllEl.textContent = allProducts.filter(p => p.status !== 'inactive').length;
    }

    const isEnChip = window.KittenI18n?.getLang() === 'en';
    const curLang = isEnChip ? 'en' : 'vi';
    const catSig = allCategories.map(c => c.id).join(',');

    const allChip = container.querySelector('[data-category="all"]');
    if (container.getAttribute('data-lang') === curLang && container.getAttribute('data-prerendered-cats') === catSig) {
        container.querySelectorAll('.category-chip:not([data-category="all"])').forEach(chip => {
            const cid = chip.getAttribute('data-category');
            const count = allProducts.filter(p => p.categoryId === cid && p.status !== 'inactive').length;
            const badge = chip.querySelector('.chip-count');
            if (badge) {
                badge.textContent = count === 0 ? (isEnChip ? 'Soon' : 'Sắp ra mắt') : count;
                badge.classList.toggle('chip-soon', count === 0);
            }
            chip.classList.toggle('active', activeCategory === cid);
            chip.onclick = () => selectCategory(cid);
        });
        if (allChip) {
            allChip.classList.toggle('active', activeCategory === 'all');
            allChip.onclick = () => selectCategory('all');
        }
        return;
    }

    container.setAttribute('data-lang', curLang);
    container.setAttribute('data-prerendered-cats', catSig);
    container.querySelectorAll('.category-chip:not([data-category="all"])').forEach(el => el.remove());

    allCategories.forEach(rawCat => {
        const cat = window.KittenI18n ? window.KittenI18n.getTranslatedCategory(rawCat) : rawCat;
        const count = allProducts.filter(p => p.categoryId === rawCat.id && p.status !== 'inactive').length;
        const chip = document.createElement('button');
        chip.className = `category-chip ${activeCategory === rawCat.id ? 'active' : ''}`;
        chip.setAttribute('data-category', rawCat.id);
        const countBadge = count === 0
            ? `<span class="chip-count chip-soon">${isEnChip ? 'Soon' : 'Sắp ra mắt'}</span>`
            : `<span class="chip-count">${count}</span>`;
        chip.innerHTML = `<i class="fas ${cat.icon || 'fa-gem'}"></i> ${cat.name} ${countBadge}`;
        chip.addEventListener('click', () => selectCategory(rawCat.id));
        container.appendChild(chip);
    });

    if (allChip) {
        allChip.classList.toggle('active', activeCategory === 'all');
        allChip.onclick = () => selectCategory('all');
    }
}

function selectCategory(catId) {
    activeCategory = catId;
    document.querySelectorAll('.category-chip').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-category') === catId);
    });
    applyFiltersAndRender();
}

function resetCatalogFilters() {
    activeCategory = 'all';
    currentSearchTerm = '';
    activePriceFilter = 'all';
    activeSort = 'default';
    const searchInput = document.getElementById('catalogSearch');
    if (searchInput) searchInput.value = '';
    const priceSelect = document.getElementById('priceFilter');
    if (priceSelect) priceSelect.value = 'all';
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'default';
    document.querySelectorAll('.category-chip').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-category') === 'all');
    });
    applyFiltersAndRender();
}

function applyFiltersAndRender() {
    let filtered = allProducts.filter(p => p.status !== 'inactive');

    if (activeCategory && activeCategory !== 'all') {
        filtered = filtered.filter(p => p.categoryId === activeCategory);
    }

    if (currentSearchTerm.trim()) {
        const q = currentSearchTerm.toLowerCase().trim();
        filtered = filtered.filter(p =>
            (p.name || '').toLowerCase().includes(q) ||
            (p.description && p.description.toLowerCase().includes(q)) ||
            (p.tag && p.tag.toLowerCase().includes(q))
        );
    }

    if (activePriceFilter === 'under-350k') {
        filtered = filtered.filter(p => Number(p.price) < 350000);
    } else if (activePriceFilter === '350k-600k') {
        filtered = filtered.filter(p => Number(p.price) >= 350000 && Number(p.price) <= 600000);
    } else if (activePriceFilter === 'over-600k') {
        filtered = filtered.filter(p => Number(p.price) > 600000);
    }

    if (activeSort === 'price-asc') filtered.sort((a, b) => Number(a.price) - Number(b.price));
    else if (activeSort === 'price-desc') filtered.sort((a, b) => Number(b.price) - Number(a.price));
    else if (activeSort === 'rating-desc') filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (activeSort === 'name-asc') filtered.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'vi'));

    renderProductsGrid(filtered);
}

function renderProductsGrid(items) {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('noProductsFound');
    const countEl = document.getElementById('resultsCount');
    if (!grid) return;

    const isEn = window.KittenI18n?.getLang() === 'en';
    if (countEl) {
        countEl.textContent = isEn ? `Showing ${items.length} pieces` : `Hiển thị ${items.length} thiết kế`;
    }

    if (items.length === 0) {
        grid.innerHTML = '';
        if (emptyState) {
            const titleEl = emptyState.querySelector('h3');
            const descEl = emptyState.querySelector('p');
            const selectedCat = allCategories.find(c => c.id === activeCategory);
            const catCount = selectedCat ? allProducts.filter(p => p.categoryId === selectedCat.id && p.status !== 'inactive').length : -1;
            if (selectedCat && catCount === 0 && !currentSearchTerm.trim()) {
                const catName = window.KittenI18n ? window.KittenI18n.getTranslatedCategory(selectedCat).name : selectedCat.name;
                if (titleEl) titleEl.innerHTML = isEn ? `${catName} — Coming Soon ✨` : `Bộ sưu tập ${catName} sắp ra mắt ✨`;
                if (descEl) descEl.textContent = isEn
                    ? `Kitten Charm is preparing sparkling new ${catName.toLowerCase()} designs just for you. Explore our Charm Necklaces in the meantime!`
                    : `Kitten Charm đang chuẩn bị những thiết kế ${catName} lấp lánh nhất dành riêng cho nàng! Ghé xem Dây Chuyền Charm trước nhé.`;
            } else {
                if (titleEl) titleEl.textContent = isEn ? 'No matching pieces found!' : 'Không tìm thấy thiết kế phù hợp!';
                if (descEl) descEl.textContent = isEn ? 'Try another keyword or reset to "All Designs".' : 'Hãy thử thay đổi từ khóa tìm kiếm hoặc chọn xem lại "Tất Cả Thiết Kế" nhé.';
            }
            emptyState.style.display = 'block';
        }
        return;
    }

    if (emptyState) emptyState.style.display = 'none';
    const curLang = isEn ? 'en' : 'vi';
    const sig = items.map(i => `${i.id}:${i.price}`).join('|');

    if (grid.getAttribute('data-prerendered-lang') === curLang && grid.getAttribute('data-prerendered-sig') === sig && grid.children.length === items.length) {
        grid.querySelectorAll('.btn-quick-add-cart').forEach(btn => {
            const id = btn.getAttribute('data-id');
            const rawItem = items.find(p => p.id === id);
            if (rawItem && !btn.disabled) {
                btn.onclick = (e) => {
                    e.preventDefault();
                    openQuickAdd(rawItem);
                };
            }
        });
        return;
    }

    grid.setAttribute('data-prerendered-lang', curLang);
    grid.setAttribute('data-prerendered-sig', sig);
    grid.innerHTML = '';

    items.forEach((rawItem, idx) => {
        const item = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(rawItem) : rawItem;
        const card = document.createElement('div');
        card.className = `menu-item ${item.isFeatured ? 'featured' : ''}`;
        const imgLoadingAttr = idx < 2 ? 'fetchpriority="high"' : 'loading="lazy"';
        const imgNorm = normImg(item.image);
        const img400 = toVariantImg(imgNorm, 400);
        const srcsetAttr = img400 !== imgNorm ? `srcset="${img400} 400w, ${imgNorm} 720w" sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 340px"` : '';
        const ratingVal = Number(item.rating) || 5;
        const reviewsCount = Number(item.reviewsCount) || 50;
        const isPreOrder = item.stockStatus === 'pre_order' || item.inStock === 'pre_order' || item.isPreOrder === true;
        const isOutOfStock = item.inStock === false || item.stockStatus === 'out_of_stock';

        let stockPillClass = '', stockPillIcon = 'fa-check-circle', stockPillText = isEn ? 'In Stock' : 'Sẵn hàng';
        if (isOutOfStock) {
            stockPillClass = 'out-of-stock'; stockPillIcon = 'fa-times-circle'; stockPillText = isEn ? 'Sold Out' : 'Tạm hết';
        } else if (isPreOrder) {
            stockPillClass = 'pre-order'; stockPillIcon = 'fa-calendar-alt'; stockPillText = isEn ? 'Pre-order 10–15d' : 'Pre-order 10–15 ngày';
        }

        card.innerHTML = `
            ${item.badge ? `<span class="hot-badge"><i class="fas fa-crown"></i> ${item.badge}</span>` : ''}
            <div class="menu-img">
                <a href="/san-pham/${rawItem.slug || rawItem.id}" aria-hidden="true" tabindex="-1">
                    <img src="${imgNorm}" ${srcsetAttr} alt="" width="720" height="720" decoding="async" ${imgLoadingAttr}>
                </a>
            </div>
            <div class="menu-info">
                <div class="card-meta-badges">
                    <span class="item-tag">${item.tag || (isEn ? '💎 Jewelry' : '💎 Trang Sức')}</span>
                    <span class="stock-pill ${stockPillClass}"><i class="fas ${stockPillIcon}"></i> <span>${stockPillText}</span></span>
                </div>
                <h3><a href="/san-pham/${rawItem.slug || rawItem.id}" style="color:inherit; text-decoration:none;">${item.name}</a></h3>
                <div class="card-rating">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                    <span>${ratingVal.toFixed(1)} (${reviewsCount})</span>
                </div>
                <p>${item.description || ''}</p>
                <div class="menu-card-bottom">
                    <div class="menu-price-row">
                        <div class="menu-price">${window.KittenI18n ? window.KittenI18n.formatMoney(item.price) : formatCurrency(item.price)}</div>
                        ${item.originalPrice && Number(item.originalPrice) > Number(item.price) ? `<span class="menu-price-original">${window.KittenI18n ? window.KittenI18n.formatMoney(item.originalPrice) : formatCurrency(item.originalPrice)}</span>` : ''}
                    </div>
                    <div class="menu-card-actions">
                        <a href="/san-pham/${rawItem.slug || rawItem.id}" class="menu-order-btn btn-view-detail" aria-label="${isEn ? 'View details' : 'Xem chi tiết'} ${item.name.replace(/"/g, '&quot;')}"><i class="fas fa-eye"></i> <span>${isEn ? 'Details' : 'Chi tiết'}</span></a>
                        ${isOutOfStock
                            ? `<button type="button" class="menu-order-btn btn-quick-add-cart disabled" disabled style="opacity:0.6;"><i class="fas fa-ban"></i> <span>${isEn ? 'Sold Out' : 'Tạm hết'}</span></button>`
                            : `<button type="button" class="menu-order-btn btn-quick-add-cart" data-id="${rawItem.id}"><i class="fas ${isPreOrder ? 'fa-calendar-plus' : 'fa-shopping-bag'}"></i> <span>${isPreOrder ? (isEn ? 'Pre-order' : 'Đặt trước') : (isEn ? 'Add to Bag' : 'Thêm giỏ')}</span></button>`}
                    </div>
                </div>
            </div>`;

        const addBtn = card.querySelector('.btn-quick-add-cart');
        if (addBtn && !isOutOfStock) {
            addBtn.addEventListener('click', (e) => {
                e.preventDefault();
                openQuickAdd(rawItem);
            });
        }
        grid.appendChild(card);
    });
}

function renderQuickModalLetters(flavorObj, productObj) {
    const grid = document.getElementById('quickModalLetterGrid');
    const label = document.getElementById('quickModalSelectedLetter');
    if (!grid) return;
    const inv = getNormalizedQuickLetterInventory(flavorObj, productObj);
    let activeL = (selectedQuickLetter && inv[selectedQuickLetter] && inv[selectedQuickLetter] !== 'out_of_stock')
        ? selectedQuickLetter
        : (ALPHABET_AZ.find(l => inv[l] !== 'out_of_stock') || 'A');
    selectedQuickLetter = activeL;
    selectedQuickLetterStatus = inv[activeL] || 'pre_order';

    const updateLabel = (l, st) => {
        if (label) {
            const stText = st === 'in_stock' ? 'Có sẵn' : (st === 'out_of_stock' ? 'Tạm hết' : 'Pre-order (10–15 ngày)');
            label.textContent = `Chữ ${l} • ${stText}`;
        }
        const noteEl = document.getElementById('quickModalPreorderNote');
        if (noteEl) noteEl.style.display = st === 'pre_order' ? 'flex' : 'none';
    };
    updateLabel(selectedQuickLetter, selectedQuickLetterStatus);

    grid.innerHTML = '';
    ALPHABET_AZ.forEach(l => {
        const st = inv[l] || 'pre_order';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `letter-tile status-${st} ${l === activeL ? 'active' : ''}`;
        btn.textContent = l;
        btn.disabled = st === 'out_of_stock';
        btn.title = `Chữ ${l} — ${st === 'in_stock' ? 'Có sẵn' : (st === 'out_of_stock' ? 'Tạm hết' : 'Pre-order')}`;
        btn.addEventListener('click', () => {
            if (st === 'out_of_stock') return;
            grid.querySelectorAll('.letter-tile').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedQuickLetter = l;
            selectedQuickLetterStatus = st;
            updateLabel(l, st);
        });
        grid.appendChild(btn);
    });
}

function openQuickAdd(rawItem) {
    const isEn = window.KittenI18n?.getLang() === 'en';
    const item = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(rawItem) : rawItem;
    currentQuickItem = rawItem;
    quickQuantity = 1;
    const rawFlavors = (Array.isArray(rawItem.flavors) && rawItem.flavors.length > 0)
        ? rawItem.flavors
        : [{ name: 'Gold', image: rawItem.image }, { name: 'Silver', image: rawItem.image }];
    const flavors = rawFlavors.map(f => typeof f === 'string' ? { name: f, image: rawItem.image } : f);
    selectedFlavorObj = flavors[0];
    selectedFlavor = flavors[0].name;
    selectedQuickLetter = 'A';

    const modal = document.getElementById('quickAddModal');
    if (!modal) {
        const inv = getNormalizedQuickLetterInventory(selectedFlavorObj, rawItem);
        const firstL = ALPHABET_AZ.find(l => inv[l] !== 'out_of_stock') || 'A';
        addToCart(rawItem, selectedFlavor, 1, firstL, inv[firstL] || 'pre_order');
        updateCartBadge();
        return;
    }

    document.getElementById('quickModalItemName').textContent = item.name;
    document.getElementById('quickModalPrice').textContent = window.KittenI18n ? window.KittenI18n.formatMoney(item.price) : formatCurrency(item.price);
    document.getElementById('quickModalImg').src = normImg(selectedFlavorObj.image || item.image);
    document.getElementById('quickQtyVal').textContent = quickQuantity;

    const flavorsContainer = document.getElementById('quickModalFlavors');
    flavorsContainer.innerHTML = '';
    flavors.forEach((f, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isSilver = String(f.name || '').toLowerCase().includes('silver');
        btn.className = `btn-flavor-chip ${idx === 0 ? 'active' : ''}`;
        btn.style.cssText = 'display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:9px 14px; border:1.5px solid #ead29c; background:#fffdfb; border-radius:999px; font-weight:700; cursor:pointer; font-size:0.88rem; transition:all 0.2s; color:#593e47;';
        btn.innerHTML = `<span class="color-swatch-dot ${isSilver ? 'swatch-silver' : 'swatch-gold'}"></span><span>${f.name}</span>`;
        if (idx === 0) {
            btn.style.borderColor = '#c96c8d';
            btn.style.background = '#fce7f0';
            btn.style.color = '#8c631c';
        }
        btn.addEventListener('click', () => {
            selectedFlavorObj = f;
            selectedFlavor = f.name;
            if (f.image) document.getElementById('quickModalImg').src = normImg(f.image);
            flavorsContainer.querySelectorAll('button').forEach(b => {
                b.style.borderColor = '#ead29c';
                b.style.background = '#fffdfb';
                b.style.color = '#593e47';
            });
            btn.style.borderColor = '#c96c8d';
            btn.style.background = '#fce7f0';
            btn.style.color = '#8c631c';
            renderQuickModalLetters(f, rawItem);
        });
        flavorsContainer.appendChild(btn);
    });

    renderQuickModalLetters(selectedFlavorObj, rawItem);
    modal.style.display = 'flex';
}

function closeQuickAddModal() {
    const modal = document.getElementById('quickAddModal');
    if (modal) modal.style.display = 'none';
}

function addToCart(item, flavor, quantity, letter, letterStatus) {
    const finalStatus = letterStatus || ((item.stockStatus === 'in_stock' || item.inStock === true) ? 'in_stock' : 'pre_order');
    if (window.KittenCart && typeof window.KittenCart.addItem === 'function') {
        window.KittenCart.addItem({
            id: item.id,
            name: item.name,
            flavor: flavor || 'Gold',
            letter: letter || 'A',
            letterStatus: finalStatus,
            price: Number(item.price),
            quantity: Number(quantity),
            image: normImg(selectedFlavorObj?.image || item.image),
            isPreOrder: finalStatus === 'pre_order'
        }, true);
    }
}

function setupEventListeners() {
    const searchInput = document.getElementById('catalogSearch');
    if (searchInput) {
        let timer;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(timer);
            timer = setTimeout(() => { currentSearchTerm = e.target.value; applyFiltersAndRender(); }, 250);
        });
    }
    const priceFilter = document.getElementById('priceFilter');
    if (priceFilter) priceFilter.addEventListener('change', (e) => { activePriceFilter = e.target.value; applyFiltersAndRender(); });
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.addEventListener('change', (e) => { activeSort = e.target.value; applyFiltersAndRender(); });

    const closeBtn = document.getElementById('closeQuickModalBtn');
    if (closeBtn) closeBtn.onclick = closeQuickAddModal;
    const modal = document.getElementById('quickAddModal');
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeQuickAddModal(); });

    const minusBtn = document.getElementById('quickQtyMinus');
    const plusBtn = document.getElementById('quickQtyPlus');
    const qtyVal = document.getElementById('quickQtyVal');
    if (minusBtn) minusBtn.onclick = () => { if (quickQuantity > 1) { quickQuantity--; if (qtyVal) qtyVal.textContent = quickQuantity; } };
    if (plusBtn) plusBtn.onclick = () => { quickQuantity++; if (qtyVal) qtyVal.textContent = quickQuantity; };

    const confirmBtn = document.getElementById('confirmQuickAddBtn');
    if (confirmBtn) {
        confirmBtn.onclick = () => {
            if (currentQuickItem && selectedQuickLetterStatus !== 'out_of_stock') {
                addToCart(currentQuickItem, selectedFlavor, quickQuantity, selectedQuickLetter, selectedQuickLetterStatus);
                closeQuickAddModal();
                updateCartBadge();
            }
        };
    }

    window.addEventListener('languageChanged', () => {
        renderCategoryChips();
        applyFiltersAndRender();
        if (window.KittenI18n && window.KittenI18n.applyTranslations) window.KittenI18n.applyTranslations();
    });
}
