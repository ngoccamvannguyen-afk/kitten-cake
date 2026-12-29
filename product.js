let hasTrackedViewItem = false;

function trackGaEvent(eventName, params) {
    try {
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, params || {});
        }
    } catch (e) {}
}

function normImg(url) {
    if (!url) return '';
    return /^(https?:\/\/|data:|\/)/i.test(url) ? url : '/' + url.replace(/^\/+/, '');
}

const FALLBACK_ITEMS = [
    {
        id: "kc_1", slug: "coquette-letter-edit",
        name: "Coquette Letter Edit - Dây chuyền nơ mềm mại", tag: "🎀 Dây Chuyền Charm",
        categoryId: "cat_necklace", price: 340000, originalPrice: 420000,
        rating: 5.0, reviewsCount: 148, isFeatured: true, badge: "Best Seller • Coquette",
        description: "Thiết kế phối tầng tiểu thư cực ngọt với charm nơ vàng mảnh, trái tim pha lê hồng cắt facet và chữ cái đính đá lấp lánh.",
        image: "/tai-nguyen/products/coquette-1.webp", status: "active", inStock: true,
        gallery: [
            "/tai-nguyen/products/coquette-1.webp",
            "/tai-nguyen/products/coquette-2.webp",
            "/tai-nguyen/products/coquette-3.webp",
            "/tai-nguyen/products/coquette-4.webp",
            "/tai-nguyen/products/coquette-5.webp"
        ],
        flavors: [
            { name: "Gold", image: "/tai-nguyen/products/coquette-1.webp" },
            { name: "Silver", image: "/tai-nguyen/products/coquette-1.webp" }
        ],
        details: {
            shelfLife: "Bảo hành hỗ trợ làm sáng & thay khoen tại Kitten Charm.",
            ingredients: "Hợp kim thép titan mạ vàng 18K bền màu, charm nơ mềm mại, pha lê hồng và chữ cái A-Z đính đá CZ."
        }
    }
];

const DEFAULT_GIFT_ADDONS = [
    { id: 'addon_velvet_box', name: 'Hộp nhung hồng cao cấp', price: 35000 },
    { id: 'addon_wax_card', name: 'Thiệp niêm phong sáp thơm', price: 20000 },
    { id: 'addon_care_kit', name: 'Bộ vệ sinh bạc chuyên dụng', price: 45000 },
    { id: 'addon_engrave', name: 'Khắc tên / Ký tự riêng', price: 50000 }
];

document.addEventListener('DOMContentLoaded', () => {
    initProductPage();
});

const ALPHABET_AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
function getNormalizedLetterInventory(flavorObj, productObj) {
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

let currentProduct = null;
let selectedFlavor = 'Gold';
let selectedFlavorObj = null;
let selectedFlavorImage = '/tai-nguyen/products/coquette-1.webp';
let selectedLetter = 'A';
let selectedLetterStatus = 'pre_order';
let selectedAddons = [];
let currentQuantity = 1;
let isInitialProductRender = true;

function applyFooterContactData(g) {
    if (!g) return;
    const contactList = document.querySelectorAll('.footer-links')[0];
    if (contactList) {
        const items = contactList.querySelectorAll('li');
        if (items[0] && g.address) items[0].innerHTML = `<i class="fas fa-map-marker-alt"></i> ${g.address}`;
        if (items[1] && g.hotline) items[1].innerHTML = `<i class="fas fa-phone-alt"></i> Hotline: <a href="tel:${g.hotline}" style="color:inherit; text-decoration:none;">${g.hotline}</a>`;
        if (items[2] && g.email) items[2].innerHTML = `<i class="fas fa-envelope"></i> Email: <a href="mailto:${g.email}" style="color:inherit; text-decoration:none;">${g.email}</a>`;
    }
}

function getThumbFlavorImg(url, size) {
    const normalized = normImg(url);
    const prodMatch = normalized.match(/^\/tai-nguyen\/products\/((?:coquette|nova|seashell|twin|velvet)-\d+)\.webp$/i);
    if (prodMatch) return `/tai-nguyen/products/${prodMatch[1]}-${size || 80}.webp`;
    return normalized;
}

function toVariantImg(url, size) {
    return getThumbFlavorImg(url, size);
}

async function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/^\/san-pham\/([^/?#]+)/);
    const productId = pathMatch ? decodeURIComponent(pathMatch[1]) : (urlParams.get('id') || urlParams.get('slug') || 'kc_1');

    let productData = null;
    let relatedProducts = [];
    let ssrData = null;
    let localData = null;
    let localTime = 0;

    const ssrEl = document.getElementById('ssrInitialData');
    if (ssrEl && ssrEl.textContent) {
        try {
            ssrData = JSON.parse(ssrEl.textContent);
            if (ssrData && ssrData.general) {
                window.__KC_SITE_CONTENT__ = { general: ssrData.general };
                applyFooterContactData(ssrData.general);
            }
        } catch (e) {}
    }

    try {
        const raw = localStorage.getItem('kittencharm_site_data');
        if (raw) {
            localData = JSON.parse(raw);
            localTime = Number(localStorage.getItem('kittencharm_site_data_time')) || Number(localData?.updatedAt) || 0;
            const items = localData?.menu?.items || [];
            const found = items.find(i => i.id === productId || i.slug === productId);
            if (found) {
                productData = found;
                relatedProducts = items.filter(i => i.id !== found.id).slice(0, 3);
            }
        }
    } catch (e) {}

    const ssrTime = Number(ssrData?.updatedAt) || 0;
    const ssrMatches = ssrData && ssrData.product && (ssrData.product.id === productId || ssrData.product.slug === productId);
    let loadedFromSsr = false;

    if (ssrMatches && (!localData || ssrTime >= localTime)) {
        productData = ssrData.product;
        relatedProducts = Array.isArray(ssrData.related) ? ssrData.related : [];
        loadedFromSsr = true;
    }

    if (!loadedFromSsr) {
        try {
            const res = await fetch(`/api/products/${encodeURIComponent(productId)}`);
            if (res.ok) {
                const json = await res.json();
                if (json.success && json.data) {
                    productData = json.data;
                    relatedProducts = json.related || [];
                }
            }
        } catch (e) {}
    }

    if (!productData) {
        try {
            const resContent = await fetch('/data/content.json');
            if (resContent.ok) {
                const data = await resContent.json();
                const items = data?.menu?.items || [];
                productData = items.find(i => i.id === productId || i.slug === productId) || items[0];
                relatedProducts = items.filter(i => i.id !== productData?.id).slice(0, 3);
            }
        } catch (e) {}
    }

    if (!productData) {
        productData = FALLBACK_ITEMS[0];
        relatedProducts = [];
    }

    currentProduct = productData;
    renderProductDetails(productData);
    renderRelatedProducts(relatedProducts);
    setupTabs();
    setupEvents();
    if (!ssrData || !ssrData.general) syncFooterContact();

    window.addEventListener('storage', (e) => {
        if (e.key === 'kittencharm_site_data' && e.newValue) {
            try {
                const updated = JSON.parse(e.newValue);
                const items = updated?.menu?.items || [];
                const found = items.find(i => i.id === productId || i.slug === productId);
                if (found) {
                    currentProduct = found;
                    renderProductDetails(found);
                    renderRelatedProducts(items.filter(i => i.id !== found.id).slice(0, 3));
                }
            } catch (err) {}
        }
    });
}

async function syncFooterContact() {
    try {
        const res = await fetch('/api/content');
        if (res.ok) {
            const json = await res.json();
            if (json?.data?.general) {
                window.__KC_SITE_CONTENT__ = json.data;
                applyFooterContactData(json.data.general);
            }
        }
    } catch (e) {}
}

function renderProductDetails(rawProduct) {
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const product = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(rawProduct) : rawProduct;

    if (!hasTrackedViewItem && rawProduct && rawProduct.id) {
        hasTrackedViewItem = true;
        trackGaEvent('view_item', {
            currency: 'VND',
            value: Number(rawProduct.price) || 0,
            items: [{
                item_id: rawProduct.id || rawProduct.slug,
                item_name: rawProduct.name,
                item_category: rawProduct.tag || 'Dây Chuyền Charm',
                price: Number(rawProduct.price) || 0,
                quantity: 1
            }]
        });
    }

    document.title = `${product.name} - Kitten Charm ${isEn ? 'Jewelry' : 'Quận 7'}`;
    const bc = document.getElementById('breadcrumbCurrentItem');
    if (bc) bc.textContent = product.name;

    const tagEl = document.getElementById('pdpTag');
    if (tagEl) tagEl.textContent = product.tag || (isEn ? '💎 Jewelry' : '💎 Trang Sức');
    const titleEl = document.getElementById('pdpTitle');
    if (titleEl) titleEl.textContent = product.name;

    const badgeEl = document.getElementById('pdpBadge');
    if (badgeEl) {
        if (product.badge) { badgeEl.textContent = product.badge; badgeEl.style.display = 'inline-block'; }
        else badgeEl.style.display = 'none';
    }

    const descEl = document.getElementById('pdpDesc');
    if (descEl) descEl.textContent = product.description || '';

    const stockEl = document.getElementById('pdpStockStatus');
    const btnAdd = document.getElementById('btnAddToCart');
    const btnBuy = document.getElementById('btnBuyNow');
    const isPreOrder = rawProduct.stockStatus === 'pre_order' || rawProduct.inStock === 'pre_order' || rawProduct.isPreOrder === true;
    const isOut = rawProduct.inStock === false || rawProduct.stockStatus === 'out_of_stock';

    if (isOut) {
        if (stockEl) { stockEl.className = 'pdp-stock-status out-of-stock'; stockEl.innerHTML = `<i class="fas fa-times-circle"></i> ${isEn ? 'Sold out' : 'Tạm hết hàng'}`; }
        if (btnAdd) { btnAdd.disabled = true; btnAdd.innerHTML = `<i class="fas fa-ban"></i> ${isEn ? 'Sold Out' : 'Tạm hết'}`; }
        if (btnBuy) btnBuy.disabled = true;
    } else if (isPreOrder) {
        if (stockEl) { stockEl.className = 'pdp-stock-status pre-order'; stockEl.innerHTML = `<i class="fas fa-calendar-check"></i> ${isEn ? 'Pre-order Available' : 'Nhận đặt trước (Pre-order)'}`; }
        if (btnAdd) { btnAdd.disabled = false; btnAdd.innerHTML = `<i class="fas fa-calendar-plus"></i> <span>${isEn ? 'Pre-order Piece' : 'Đặt trước'}</span>`; }
        if (btnBuy) { btnBuy.disabled = false; }
    } else {
        if (stockEl) { stockEl.className = 'pdp-stock-status in-stock'; stockEl.innerHTML = `<i class="fas fa-check-circle"></i> ${isEn ? 'In stock at boutique' : 'Sẵn hàng tại boutique'}`; }
        if (btnAdd) { btnAdd.disabled = false; btnAdd.innerHTML = `<i class="fas fa-shopping-bag"></i> <span>${isEn ? 'Add to Bag' : 'Thêm vào túi đồ'}</span>`; }
        if (btnBuy) { btnBuy.disabled = false; }
    }

    const mainImg = document.getElementById('pdpMainImg');
    const thumbsContainer = document.getElementById('pdpThumbnails');
    const gallery = ((rawProduct.gallery && rawProduct.gallery.length > 0) ? rawProduct.gallery : [rawProduct.image || '/tai-nguyen/products/coquette-1.webp']).map(normImg);

    if (mainImg) {
        if (mainImg.getAttribute('src') !== gallery[0]) mainImg.src = gallery[0];
        mainImg.alt = product.name;
    }

    function selectMainImage(imgUrl) {
        const normalized = normImg(imgUrl);
        if (mainImg && mainImg.getAttribute('src') !== normalized) mainImg.src = normalized;
        document.querySelectorAll('.pdp-thumb-item').forEach(t => {
            t.classList.toggle('active', t.getAttribute('data-img') === normalized);
        });
    }

    const pdpContainer = document.querySelector('.pdp-container');
    const canHydrateSsr = Boolean(
        isInitialProductRender && !isEn && pdpContainer &&
        pdpContainer.getAttribute('data-ssr-slug') === (rawProduct.slug || rawProduct.id) &&
        pdpContainer.getAttribute('data-ssr-lang') === 'vi'
    );

    if (thumbsContainer) {
        if (canHydrateSsr && thumbsContainer.children.length === gallery.length) {
            thumbsContainer.querySelectorAll('.pdp-thumb-item').forEach(thumb => {
                const imgUrl = thumb.getAttribute('data-img');
                if (imgUrl) thumb.addEventListener('click', () => selectMainImage(imgUrl));
            });
        } else {
            thumbsContainer.innerHTML = '';
            gallery.forEach((imgUrl, index) => {
                const thumb = document.createElement('div');
                thumb.className = `pdp-thumb-item ${index === 0 ? 'active' : ''}`;
                thumb.setAttribute('data-img', imgUrl);
                thumb.innerHTML = `<img src="${toVariantImg(imgUrl, 160)}" alt="${product.name} - góc chụp ${index + 1} Kitten Charm" width="76" height="76" decoding="async">`;
                thumb.addEventListener('click', () => selectMainImage(imgUrl));
                thumbsContainer.appendChild(thumb);
            });
        }
    }

    const flavorContainer = document.getElementById('flavorSelector');
    const flavorDisplay = document.getElementById('selectedFlavorName');
    const defaultFlavors = [
        { name: 'Gold', image: gallery[0] },
        { name: 'Silver', image: gallery[0] }
    ];
    const flavors = ((rawProduct.flavors && rawProduct.flavors.length > 0) ? rawProduct.flavors : defaultFlavors).map(f =>
        typeof f === 'string' ? { name: f, image: gallery[0] } : { ...f, image: normImg(f.image || gallery[0]) }
    );

    selectedFlavorObj = flavors[0];
    selectedFlavor = flavors[0].name;
    selectedFlavorImage = flavors[0].image;
    if (flavorDisplay) flavorDisplay.textContent = selectedFlavor;
    if (!isInitialProductRender) selectMainImage(selectedFlavorImage);
    isInitialProductRender = false;

    function updateLetterUI(letter, status) {
        selectedLetter = letter;
        selectedLetterStatus = status;
        const letterDisp = document.getElementById('selectedLetterDisplay');
        const preorderNote = document.getElementById('pdpPreorderNote');
        const labelVi = status === 'in_stock' ? 'Có sẵn' : (status === 'out_of_stock' ? 'Tạm hết' : 'Pre-order (10–15 ngày)');
        const labelEn = status === 'in_stock' ? 'In Stock' : (status === 'out_of_stock' ? 'Sold Out' : 'Pre-order (10–15 days)');
        if (letterDisp) letterDisp.textContent = isEn ? `Letter ${letter} • ${labelEn}` : `Chữ ${letter} • ${labelVi}`;
        if (preorderNote) preorderNote.style.display = status === 'pre_order' ? 'flex' : 'none';

        if (status === 'out_of_stock') {
            if (stockEl) { stockEl.className = 'pdp-stock-status out-of-stock'; stockEl.innerHTML = `<i class="fas fa-times-circle"></i> ${isEn ? `Letter ${letter} Sold out` : `Chữ ${letter} tạm hết hàng`}`; }
            if (btnAdd) { btnAdd.disabled = true; btnAdd.innerHTML = `<i class="fas fa-ban"></i> ${isEn ? 'Sold Out' : 'Tạm hết'}`; }
            if (btnBuy) btnBuy.disabled = true;
        } else if (status === 'pre_order') {
            if (stockEl) { stockEl.className = 'pdp-stock-status pre-order'; stockEl.innerHTML = `<i class="fas fa-calendar-check"></i> ${isEn ? `Letter ${letter} • Pre-order (10–15 days)` : `Chữ ${letter} • Pre-order (10–15 ngày)`}`; }
            if (btnAdd) { btnAdd.disabled = false; btnAdd.innerHTML = `<i class="fas fa-calendar-plus"></i> <span>${isEn ? 'Pre-order (10–15 days)' : 'Đặt trước (10–15 ngày)'}</span>`; }
            if (btnBuy) btnBuy.disabled = false;
        } else {
            if (stockEl) { stockEl.className = 'pdp-stock-status in-stock'; stockEl.innerHTML = `<i class="fas fa-check-circle"></i> ${isEn ? `Letter ${letter} • In stock` : `Chữ ${letter} • Sẵn hàng tại boutique`}`; }
            if (btnAdd) { btnAdd.disabled = false; btnAdd.innerHTML = `<i class="fas fa-shopping-bag"></i> <span>${isEn ? 'Add to Bag' : 'Thêm vào túi đồ'}</span>`; }
            if (btnBuy) btnBuy.disabled = false;
        }
    }

    function renderLetterGrid(fObj, hydrateOnly) {
        const gridEl = document.getElementById('pdpLetterGrid');
        if (!gridEl) return;
        const inv = getNormalizedLetterInventory(fObj, rawProduct);
        // Preserve selected letter if still available, else pick first non-out-of-stock
        let targetLetter = (selectedLetter && inv[selectedLetter] && inv[selectedLetter] !== 'out_of_stock')
            ? selectedLetter
            : (ALPHABET_AZ.find(l => inv[l] !== 'out_of_stock') || 'A');
        if (hydrateOnly && gridEl.children.length === ALPHABET_AZ.length) {
            gridEl.querySelectorAll('.letter-tile').forEach(btn => {
                const l = btn.getAttribute('data-letter') || btn.textContent.trim();
                const st = inv[l] || 'pre_order';
                btn.onclick = () => {
                    if (st === 'out_of_stock') return;
                    gridEl.querySelectorAll('.letter-tile').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    updateLetterUI(l, st);
                    trackGaEvent('select_letter', {
                        item_id: rawProduct.id || rawProduct.slug || '',
                        item_name: rawProduct.name || '',
                        letter: l,
                        stock_status: st
                    });
                };
            });
            updateLetterUI(targetLetter, inv[targetLetter] || 'pre_order');
            return;
        }
        gridEl.innerHTML = '';
        ALPHABET_AZ.forEach(l => {
            const st = inv[l] || 'pre_order';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `letter-tile status-${st} ${l === targetLetter ? 'active' : ''}`;
            btn.setAttribute('data-letter', l);
            btn.textContent = l;
            btn.disabled = st === 'out_of_stock';
            const stText = isEn
                ? (st === 'in_stock' ? 'In Stock' : (st === 'out_of_stock' ? 'Sold Out' : 'Pre-order'))
                : (st === 'in_stock' ? 'Có sẵn' : (st === 'out_of_stock' ? 'Tạm hết' : 'Pre-order'));
            btn.title = isEn ? `Letter ${l} — ${stText}` : `Chữ ${l} — ${stText}`;
            btn.addEventListener('click', () => {
                if (st === 'out_of_stock') return;
                gridEl.querySelectorAll('.letter-tile').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                updateLetterUI(l, st);
                trackGaEvent('select_letter', {
                    item_id: rawProduct.id || rawProduct.slug || '',
                    item_name: rawProduct.name || '',
                    letter: l,
                    stock_status: st
                });
            });
            gridEl.appendChild(btn);
        });
        updateLetterUI(targetLetter, inv[targetLetter] || 'pre_order');
    }

    renderLetterGrid(selectedFlavorObj, canHydrateSsr);

    if (flavorContainer) {
        if (canHydrateSsr && flavorContainer.children.length === flavors.length) {
            flavorContainer.querySelectorAll('.flavor-pill').forEach((pill, index) => {
                const flavorObj = flavors[index];
                if (!flavorObj) return;
                pill.onclick = () => {
                    document.querySelectorAll('.flavor-pill').forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    selectedFlavorObj = flavorObj;
                    selectedFlavor = flavorObj.name;
                    selectedFlavorImage = flavorObj.image;
                    if (flavorDisplay) flavorDisplay.textContent = flavorObj.name;
                    selectMainImage(flavorObj.image);
                    renderLetterGrid(flavorObj, false);
                };
            });
        } else {
            flavorContainer.innerHTML = '';
            flavors.forEach((flavorObj, index) => {
                const pill = document.createElement('button');
                pill.type = 'button';
                const lowerName = String(flavorObj.name || '').toLowerCase();
                const isSilver = lowerName.includes('silver') || lowerName.includes('bạc');
                const swatchCls = isSilver ? 'swatch-silver' : 'swatch-gold';
                pill.className = `flavor-pill color-pill ${index === 0 ? 'active' : ''}`;
                pill.innerHTML = `
                    <span class="color-swatch-dot ${swatchCls}"></span>
                    <span>${flavorObj.name}</span>
                    <i class="fas fa-check checkmark"></i>
                `;
                pill.addEventListener('click', () => {
                    document.querySelectorAll('.flavor-pill').forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    selectedFlavorObj = flavorObj;
                    selectedFlavor = flavorObj.name;
                    selectedFlavorImage = flavorObj.image;
                    if (flavorDisplay) flavorDisplay.textContent = flavorObj.name;
                    selectMainImage(flavorObj.image);
                    renderLetterGrid(flavorObj, false);
                });
                flavorContainer.appendChild(pill);
            });
        }
    }

    selectedAddons = [];

    const details = product.details || {};
    const specBrand = document.getElementById('pdpSpecBrand');
    if (specBrand) specBrand.textContent = details.brand || 'Kitten Charm';
    const specLength = document.getElementById('pdpSpecLength');
    if (specLength) specLength.textContent = details.length || (isEn ? '40 + 5cm (adjustable)' : '40 + 5cm (có thể điều chỉnh)');
    const specMaterial = document.getElementById('pdpSpecMaterial');
    if (specMaterial) specMaterial.textContent = details.material || details.ingredients || (isEn ? 'Real gold-plated eco-friendly copper' : 'Đồng thân thiện môi trường mạ vàng thật');
    const specSize = document.getElementById('pdpSpecSize');
    if (specSize) specSize.textContent = details.size || (isEn ? 'Manual measurement may vary slightly' : 'Đo thủ công có thể sai số nhỏ');

    const craftBox = document.getElementById('pdpCraftNoteBox');
    const craftText = document.getElementById('pdpCraftNoteText');
    if (craftBox && craftText) {
        if (details.craftNote && String(details.craftNote).trim()) {
            craftText.textContent = details.craftNote;
            craftBox.style.display = 'block';
        } else {
            craftBox.style.display = 'none';
        }
    }

    const ingEl = document.getElementById('pdpDetailIngredients');
    if (ingEl) ingEl.textContent = details.ingredients || details.material || '';
    const careEl = document.getElementById('pdpDetailCare');
    if (careEl && details.care) careEl.textContent = details.care;
    const warEl = document.getElementById('pdpDetailWarranty');
    if (warEl && details.warranty) warEl.textContent = details.warranty;
    const packEl = document.getElementById('pdpDetailPackaging');
    if (packEl && details.packaging) packEl.textContent = details.packaging;
    const shelfEl = document.getElementById('pdpDetailShelfLife');
    if (shelfEl) shelfEl.textContent = details.shelfLife || '';

    updateSubtotalPreview();
    if (window.KittenI18n && window.KittenI18n.applyTranslations && (isEn || !canHydrateSsr)) window.KittenI18n.applyTranslations();
}

function getAddonTotal() {
    return selectedAddons.reduce((sum, a) => sum + (Number(a.price) || 0), 0);
}

function updateSubtotalPreview() {
    const qtyInput = document.getElementById('pdpQtyInput');
    if (!qtyInput) return;
    currentQuantity = Math.max(1, Math.min(99, parseInt(qtyInput.value, 10) || 1));
    qtyInput.value = currentQuantity;

    const basePrice = Number(currentProduct?.price) || 0;
    const addonExtra = getAddonTotal();
    const unitPrice = basePrice + addonExtra;
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const fmt = isEn ? (v) => window.KittenI18n.formatMoney(v) : formatCurrency;

    const priceEl = document.getElementById('pdpPrice');
    if (priceEl) {
        if (addonExtra > 0) {
            priceEl.innerHTML = `${fmt(unitPrice)} <small style="font-size:0.86rem; color:#6b535f; font-weight:600;">(${formatCurrency(basePrice)} + ${formatCurrency(addonExtra)} gói quà)</small>`;
        } else {
            priceEl.textContent = fmt(unitPrice);
        }
    }
    const subtotalDisplay = document.getElementById('pdpSubtotalDisplay');
    if (subtotalDisplay) subtotalDisplay.textContent = fmt(unitPrice * currentQuantity);
}

window.addEventListener('languageChanged', () => {
    if (currentProduct) renderProductDetails(currentProduct);
    if (window._currentRelatedProducts) renderRelatedProducts(window._currentRelatedProducts);
    updateSubtotalPreview();
});

function setupEvents() {
    const btnMinus = document.getElementById('btnPdpQtyMinus');
    const btnPlus = document.getElementById('btnPdpQtyPlus');
    const qtyInput = document.getElementById('pdpQtyInput');

    if (btnMinus) btnMinus.onclick = () => { if (currentQuantity > 1) { currentQuantity--; qtyInput.value = currentQuantity; updateSubtotalPreview(); } };
    if (btnPlus) btnPlus.onclick = () => { if (currentQuantity < 99) { currentQuantity++; qtyInput.value = currentQuantity; updateSubtotalPreview(); } };
    if (qtyInput) qtyInput.onchange = updateSubtotalPreview;

    function buildCartPayload() {
        const basePrice = Number(currentProduct.price) || 0;
        const addonExtra = getAddonTotal();
        return {
            id: currentProduct.id,
            name: currentProduct.name,
            basePrice,
            price: basePrice + addonExtra,
            flavor: selectedFlavor,
            letter: selectedLetter || 'A',
            letterStatus: selectedLetterStatus || 'pre_order',
            toppings: [...selectedAddons],
            addonTotal: addonExtra,
            image: normImg(selectedFlavorImage || currentProduct.image || '/tai-nguyen/products/coquette-1.webp'),
            quantity: currentQuantity,
            isPreOrder: (selectedLetterStatus || 'pre_order') === 'pre_order'
        };
    }

    const btnAdd = document.getElementById('btnAddToCart');
    if (btnAdd) btnAdd.onclick = () => {
        if (!currentProduct || currentProduct.inStock === false || selectedLetterStatus === 'out_of_stock') return;
        window.KittenCart.addItem(buildCartPayload(), true);
    };
    const btnBuy = document.getElementById('btnBuyNow');
    if (btnBuy) btnBuy.onclick = () => {
        if (!currentProduct || currentProduct.inStock === false || selectedLetterStatus === 'out_of_stock') return;
        window.KittenCart.addItem(buildCartPayload(), false);
        window.location.href = '/cart';
    };
}

function setupTabs() {
    const tabBtns = document.querySelectorAll('.pdp-tab-btn');
    const tabContents = document.querySelectorAll('.pdp-tab-content');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) targetContent.classList.add('active');
        });
    });
}

function renderRelatedProducts(products) {
    window._currentRelatedProducts = products;
    const grid = document.getElementById('relatedProductsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    if (!products || products.length === 0) { grid.style.display = 'none'; return; }

    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const fmt = isEn ? (v) => window.KittenI18n.formatMoney(v) : formatCurrency;

    products.forEach(rawItem => {
        const item = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(rawItem) : rawItem;
        const imgNorm = normImg(item.image);
        const img400 = toVariantImg(imgNorm, 400);
        const srcsetAttr = img400 !== imgNorm ? `srcset="${img400} 400w, ${imgNorm} 720w" sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 340px"` : '';
        const card = document.createElement('div');
        card.className = `menu-item ${item.isFeatured ? 'featured' : ''}`;
        card.innerHTML = `
            ${item.badge ? `<span class="hot-badge"><i class="fas fa-crown"></i> ${item.badge}</span>` : ''}
            <div class="menu-img">
                <a href="/san-pham/${rawItem.slug || rawItem.id}" aria-hidden="true" tabindex="-1">
                    <img src="${imgNorm}" ${srcsetAttr} alt="" width="720" height="720" loading="lazy" decoding="async">
                </a>
            </div>
            <div class="menu-info">
                <span class="item-tag">${item.tag || '💎 Trang Sức'}</span>
                <h3><a href="/san-pham/${rawItem.slug || rawItem.id}" style="color:inherit; text-decoration:none;">${item.name}</a></h3>
                <p>${item.description || ''}</p>
                <div class="menu-card-bottom">
                    <div class="menu-price-row">
                        <div class="menu-price">${fmt(item.price)}</div>
                        <span class="menu-price-subtext">${item.unitSubtext || 'S925 • 18K'}</span>
                    </div>
                    <div class="menu-card-actions">
                        <a href="/san-pham/${rawItem.slug || rawItem.id}" class="menu-order-btn btn-view-detail" aria-label="${isEn ? 'View details' : 'Xem chi tiết'} ${item.name.replace(/"/g, '&quot;')}"><i class="fas fa-eye"></i> ${isEn ? 'Details' : 'Chi tiết'}</a>
                        <button type="button" class="menu-order-btn btn-quick-add-cart" data-item-id="${rawItem.id}"><i class="fas fa-shopping-bag"></i> ${isEn ? 'Add' : 'Thêm giỏ'}</button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    grid.onclick = (e) => {
        const quickAddBtn = e.target.closest('.btn-quick-add-cart');
        if (!quickAddBtn) return;
        e.preventDefault();
        const target = products.find(p => p.id === quickAddBtn.getAttribute('data-item-id'));
        if (target && window.KittenCart) {
            const f0 = target.flavors?.[0];
            window.KittenCart.addItem({
                id: target.id, name: target.name, price: target.price,
                flavor: typeof f0 === 'string' ? f0 : (f0?.name || 'Vàng Hồng 18K'),
                toppings: [], image: normImg(f0?.image || target.image), quantity: 1
            }, true);
        }
    };
}

function formatCurrency(val) {
    if (isNaN(val)) return '0đ';
    return Number(val).toLocaleString('vi-VN') + 'đ';
}
