function normImg(url) {
    if (!url) return '';
    return /^(https?:\/\/|data:|\/)/i.test(url) ? url : '/' + url.replace(/^\/+/, '');
}

const FALLBACK_ITEMS = [
    {
        id: "menu_1",
        slug: "donut-xop-mem-signature",
        name: "Donut Xốp Mềm Signature",
        tag: "🍩 Món Signature",
        categoryId: "cat_donut",
        price: 10000,
        originalPrice: 15000,
        rating: 5.0,
        reviewsCount: 128,
        isFeatured: true,
        badge: "Best Seller • Món Chính",
        description: "Món bánh chủ đạo nướng tươi mỗi ngày, ruột mềm xốp phủ socola Bỉ, cốm cầu vồng, dâu tây hoặc matcha ngọt dịu.",
        image: "/tai-nguyen/donut-collection.webp",
        status: "active",
        inStock: true,
        flavors: [
            { name: "Vị Choco", image: "/tai-nguyen/donut-choco.webp" },
            { name: "Vị Vani", image: "/tai-nguyen/donut-vani.webp" },
            { name: "Vị Matcha", image: "/tai-nguyen/donut-matcha.webp" },
            { name: "Vị Dâu", image: "/tai-nguyen/donut-dau.webp" }
        ],
        details: {
            shelfLife: "Dùng ngon nhất trong ngày hoặc 2 ngày ngăn mát tủ lạnh.",
            ingredients: "Bột mì thượng hạng, bơ lạt nguyên chất, trứng gà tươi, men Pháp, sốt chocolate và matcha nhập khẩu."
        }
    },
    {
        id: "menu_2",
        slug: "tart-trung-beo-ngay-gion-rum",
        name: "Tart Trứng Béo Ngậy Giòn Rụm",
        tag: "🥧 Bánh Nướng Nóng",
        categoryId: "cat_baked",
        price: 18000,
        originalPrice: 22000,
        rating: 4.9,
        reviewsCount: 94,
        isFeatured: true,
        badge: "Vỏ Ngàn Lớp",
        description: "Lớp vỏ ngàn lớp giòn tan rụm kết hợp cùng nhân kem trứng sữa nướng xém mặt thơm lừng béo ngậy chuẩn vị Hồng Kông.",
        image: "/tai-nguyen/tart-trung.webp",
        status: "active",
        inStock: true,
        flavors: [
            { name: "Tart Trứng Truyền Thống", image: "/tai-nguyen/tart-trung.webp" }
        ],
        details: {
            shelfLife: "Ngon nhất khi ăn nóng trong ngày; bảo quản ngăn mát 2 ngày, làm nóng lại bằng nồi chiên không dầu 3 phút.",
            ingredients: "Bột ngàn lớp cao cấp, lòng đỏ trứng gà tươi, whipping cream, sữa tươi tiệt trùng, bơ Anchor."
        }
    },
    {
        id: "menu_3",
        slug: "oreo-cheesecake",
        name: "Oreo Cheesecake",
        tag: "🍰 Bánh Lạnh Hũ",
        categoryId: "cat_cold",
        price: 35000,
        originalPrice: 40000,
        rating: 5.0,
        reviewsCount: 86,
        isFeatured: true,
        badge: "Yêu Thích",
        description: "Sự kết hợp hoàn hảo giữa cream cheese béo ngậy chua dịu và vụn bánh quy Oreo giòn rụm, đóng hũ sạch sẽ tiện lợi.",
        image: "/tai-nguyen/oreo-cheesecake.webp",
        status: "active",
        inStock: true,
        flavors: [
            { name: "Oreo Vụn Giòn", image: "/tai-nguyen/oreo-cheesecake.webp" }
        ],
        details: {
            shelfLife: "Bảo quản ngăn mát từ 3 - 5 ngày. Dùng lạnh trực tiếp.",
            ingredients: "Cream cheese New Zealand, bánh Oreo nguyên bản, whipping cream tươi, bơ lạt, đường ăn kiêng nhẹ."
        }
    },
    {
        id: "menu_4",
        slug: "panna-cotta-trai-cay-thanh-mat",
        name: "Panna Cotta Trái Cây Thanh Mát",
        tag: "🍮 Tráng Miệng Ý",
        categoryId: "cat_cold",
        price: 25000,
        originalPrice: 30000,
        rating: 4.8,
        reviewsCount: 62,
        isFeatured: false,
        badge: "Thanh Mát",
        description: "Món tráng miệng thanh mát từ nước Ý, pudding sữa mềm mịn tan ngay trên đầu lưỡi cùng sốt mứt trái cây chua ngọt.",
        image: "/tai-nguyen/panna-cotta.webp",
        status: "active",
        inStock: true,
        flavors: [
            { name: "Sốt Dâu Tây Tươi", image: "/tai-nguyen/panna-cotta.webp" },
            { name: "Sốt Chanh Dây Chua Ngọt", image: "/tai-nguyen/panna-cotta.webp" },
            { name: "Sốt Kiwi Xanh", image: "/tai-nguyen/panna-cotta.webp" }
        ],
        details: {
            shelfLife: "Dùng lạnh, bảo quản ngăn mát tủ lạnh trong 3 ngày.",
            ingredients: "Sữa tươi Đà Lạt, whipping cream, gelatin hữu cơ, mứt trái cây cô đặc tự nấu không chất bảo quản."
        }
    },
    {
        id: "menu_5",
        slug: "combo-hop-6-donut-qua-tang",
        name: "Combo Hộp 6 Donut Quà Tặng",
        tag: "🎁 Combo Tiết Kiệm",
        categoryId: "cat_combo",
        price: 50000,
        originalPrice: 60000,
        rating: 5.0,
        reviewsCount: 115,
        isFeatured: true,
        badge: "Mua 5 Tặng 1",
        description: "Hộp quà tặng mèo Kitten Cake siêu cưng gồm 6 chiếc Donut đủ vị (Choco, Vani, Dâu tây, Matcha, Hạnh nhân). Tặng kèm thiệp nhỏ!",
        image: "/tai-nguyen/donut-box.webp",
        status: "active",
        inStock: true,
        flavors: [
            { name: "Set Mix 6 Vị Đầy Đủ", image: "/tai-nguyen/donut-box.webp" }
        ],
        details: {
            shelfLife: "Dùng trong 24h - 48h. Thích hợp mang tặng bạn bè, người yêu, sinh nhật.",
            ingredients: "Đầy đủ các vị signature Donut Kitten Cake."
        }
    },
    {
        id: "menu_6",
        slug: "hop-4-tart-trung-nong-gion",
        name: "Hộp 4 Tart Trứng Nóng Giòn",
        tag: "🥧 Bánh Nướng Nóng",
        categoryId: "cat_baked",
        price: 65000,
        originalPrice: 72000,
        rating: 4.9,
        reviewsCount: 57,
        isFeatured: false,
        badge: "Tiết Kiệm",
        description: "Set 4 chiếc Tart trứng nướng nóng hổi đóng hộp sang trọng, giòn tan ngàn lớp cho bữa xế văn phòng ấm áp.",
        image: "/tai-nguyen/tart-trung.webp",
        status: "active",
        inStock: true,
        flavors: [
            { name: "Hộp 4 Chiếc Tiêu Chuẩn", image: "/tai-nguyen/tart-trung.webp" }
        ],
        details: {
            shelfLife: "Ăn ngon nhất khi còn ấm giòn trong ngày.",
            ingredients: "Trứng gà tươi, whipping cream, bơ lạt hảo hạng."
        }
    }
];

// Kitten Cake - Product Detail Page Controller
document.addEventListener('DOMContentLoaded', () => {
    initProductPage();
});

let currentProduct = null;
let selectedFlavor = 'Vị Choco';
let selectedFlavorImage = '/tai-nguyen/donut-choco.webp';
let selectedToppings = [];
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

function getThumbFlavorImg(url) {
    const normalized = normImg(url);
    const miniMatch = normalized.match(/^\/tai-nguyen\/(donut-(?:choco|vani|dau|matcha))\.webp$/i);
    if (miniMatch) return `/tai-nguyen/${miniMatch[1]}-80.webp`;
    return normalized;
}

async function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/^\/san-pham\/([^/?#]+)/);
    const productId = pathMatch ? decodeURIComponent(pathMatch[1]) : (urlParams.get('id') || urlParams.get('slug') || 'menu_1');

    let productData = null;
    let relatedProducts = [];
    let ssrData = null;
    let localData = null;
    let localTime = 0;

    // 1. Read embedded SSR JSON payload (eliminates extra API fetches on initial load)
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
        const raw = localStorage.getItem('kitten_site_data');
        if (raw) {
            localData = JSON.parse(raw);
            localTime = Number(localStorage.getItem('kitten_site_data_time')) || Number(localData?.updatedAt) || 0;
            const items = localData?.menu?.items || [];
            const found = items.find(i => i.id === productId || i.slug === productId);
            if (found) {
                productData = found;
                relatedProducts = items.filter(i => i.id !== found.id).slice(0, 3);
            }
        }
    } catch (e) {}

    const ssrTime = Number(ssrData?.updatedAt) || 0;
    const ssrMatchesProduct = ssrData && ssrData.product && (ssrData.product.id === productId || ssrData.product.slug === productId);
    let loadedFromSsr = false;

    if (ssrMatchesProduct && (!localData || ssrTime >= localTime)) {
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
                    const apiTime = Number(json.data.updatedAt) || 0;
                    if (!localData || apiTime >= localTime) {
                        productData = json.data;
                        relatedProducts = json.related || [];
                    }
                }
            }
        } catch (e) {
            console.warn('API /api/products/:id không phản hồi, thử tải từ content.json/localStorage...');
        }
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
        } catch (e) {
            console.error('Không thể tải dữ liệu sản phẩm từ file json.');
        }
    }

    if (!productData && typeof FALLBACK_ITEMS !== 'undefined' && FALLBACK_ITEMS.length > 0) {
        productData = FALLBACK_ITEMS.find(i => i.id === productId || i.slug === productId) || FALLBACK_ITEMS[0];
        relatedProducts = FALLBACK_ITEMS.filter(i => i.id !== productData?.id).slice(0, 3);
    }

    if (productData) {
        currentProduct = productData;
        renderProductDetails(productData);
        renderRelatedProducts(relatedProducts);
        setupTabs();
        setupEvents();
        if (!ssrData || !ssrData.general) {
            syncFooterContact();
        }
    }

    // Lắng nghe cập nhật từ tab admin
    window.addEventListener('storage', (e) => {
        if (e.key === 'kitten_site_data' && e.newValue) {
            try {
                const updated = JSON.parse(e.newValue);
                const items = updated?.menu?.items || [];
                const found = items.find(i => i.id === productId);
                if (found) {
                    currentProduct = found;
                    renderProductDetails(found);
                    renderRelatedProducts(items.filter(i => i.id !== productId).slice(0, 3));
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
            const g = json?.data?.general;
            if (g) {
                window.__KC_SITE_CONTENT__ = json.data;
                applyFooterContactData(g);
            }
        }
    } catch (e) {}
}

function renderProductDetails(rawProduct) {
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const product = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(rawProduct) : rawProduct;

    // 1. Meta & Title
    document.title = `${product.name} - Kitten Cake ${isEn ? 'District 7' : 'Quận 7'}`;
    const breadcrumbItem = document.getElementById('breadcrumbCurrentItem');
    if (breadcrumbItem) breadcrumbItem.textContent = product.name;

    // 2. Info
    const tagEl = document.getElementById('pdpTag');
    if (tagEl) tagEl.textContent = product.tag || (isEn ? '🍩 Signature Item' : '🍩 Món Bánh');

    const titleEl = document.getElementById('pdpTitle');
    if (titleEl) titleEl.textContent = product.name;

    const badgeEl = document.getElementById('pdpBadge');
    if (badgeEl) {
        if (product.badge) {
            badgeEl.textContent = product.badge;
            badgeEl.style.display = 'inline-block';
        } else {
            badgeEl.style.display = 'none';
        }
    }

    const descEl = document.getElementById('pdpDesc');
    if (descEl) descEl.textContent = product.description;

    // 3. Stock Status
    const stockEl = document.getElementById('pdpStockStatus');
    const btnAdd = document.getElementById('btnAddToCart');
    const btnBuy = document.getElementById('btnBuyNow');
    const isPreOrder = product.stockStatus === 'pre_order' || product.inStock === 'pre_order' || product.isPreOrder === true;

    if (product.inStock === false || product.stockStatus === 'out_of_stock') {
        if (stockEl) {
            stockEl.className = 'pdp-stock-status out-of-stock';
            stockEl.innerHTML = `<i class="fas fa-times-circle"></i> ${isEn ? 'Sold out today' : 'Đã hết hàng hôm nay'}`;
        }
        if (btnAdd) {
            btnAdd.disabled = true;
            btnAdd.innerHTML = `<i class="fas fa-ban"></i> ${isEn ? 'Out of Stock' : 'Tạm hết bánh'}`;
        }
        if (btnBuy) btnBuy.disabled = true;
    } else if (isPreOrder) {
        if (stockEl) {
            stockEl.className = 'pdp-stock-status pre-order';
            stockEl.innerHTML = `<i class="fas fa-calendar-check"></i> ${isEn ? 'Pre-order Available' : 'Nhận đặt trước (Pre-order)'}`;
        }
        if (btnAdd) {
            btnAdd.disabled = false;
            btnAdd.innerHTML = `<i class="fas fa-calendar-plus"></i> <span data-i18n="pdp_btn_preorder">${isEn ? 'Pre-order Cake' : 'Đặt trước bánh'}</span>`;
        }
        if (btnBuy) {
            btnBuy.disabled = false;
            btnBuy.innerHTML = `<i class="fas fa-bolt"></i> <span data-i18n="pdp_btn_preorder_now">${isEn ? 'Pre-order Now' : 'Đặt trước ngay'}</span>`;
        }
    } else {
        if (stockEl) {
            stockEl.className = 'pdp-stock-status in-stock';
            stockEl.innerHTML = `<i class="fas fa-check-circle"></i> ${isEn ? 'Freshly baked in store' : 'Đang nướng sẵn tại tiệm'}`;
        }
        if (btnAdd) {
            btnAdd.disabled = false;
            btnAdd.innerHTML = `<i class="fas fa-cart-plus"></i> <span data-i18n="pdp_btn_add_cart">${isEn ? 'Add to Cart' : 'Thêm vào giỏ hàng'}</span>`;
        }
        if (btnBuy) {
            btnBuy.disabled = false;
            btnBuy.innerHTML = `<i class="fas fa-bolt"></i> <span data-i18n="pdp_btn_buy_now">${isEn ? 'Buy Now' : 'Mua ngay'}</span>`;
        }
    }

    // 4. Image Gallery
    const mainImg = document.getElementById('pdpMainImg');
    const thumbsContainer = document.getElementById('pdpThumbnails');

    const gallery = ((product.gallery && product.gallery.length > 0)
        ? product.gallery
        : [product.image || '/tai-nguyen/donut-collection.webp']).map(normImg);

    if (mainImg) {
        const curSrc = mainImg.getAttribute('src') || '';
        const targetSrc = gallery[0];
        if (!curSrc || curSrc !== targetSrc) {
            mainImg.src = targetSrc;
        }
        mainImg.alt = product.name;
    }

    if (thumbsContainer) {
        thumbsContainer.innerHTML = '';
        gallery.forEach((imgUrl, index) => {
            const thumb = document.createElement('div');
            thumb.className = `pdp-thumb-item ${index === 0 ? 'active' : ''}`;
            thumb.setAttribute('data-img', imgUrl);
            thumb.innerHTML = `<img src="${normImg(imgUrl)}" alt="" width="76" height="76" loading="lazy" decoding="async">`;
            thumb.addEventListener('click', () => {
                selectMainImage(imgUrl);
            });
            thumbsContainer.appendChild(thumb);
        });
    }

    function selectMainImage(imgUrl) {
        const normalized = normImg(imgUrl);
        if (mainImg && mainImg.getAttribute('src') !== normalized) mainImg.src = normalized;
        document.querySelectorAll('.pdp-thumb-item').forEach(t => {
            t.classList.toggle('active', t.getAttribute('data-img') === normalized);
        });
    }

    // 5. Flavors Selector (Vị Choco, Vani, Matcha, Dâu)
    const flavorContainer = document.getElementById('flavorSelector');
    const flavorDisplay = document.getElementById('selectedFlavorName');

    const defaultFlavors = [
        { name: 'Vị Choco', image: '/tai-nguyen/donut-choco.webp' },
        { name: 'Vị Vani', image: '/tai-nguyen/donut-vani.webp' },
        { name: 'Vị Matcha', image: '/tai-nguyen/donut-matcha.webp' },
        { name: 'Vị Dâu', image: '/tai-nguyen/donut-dau.webp' }
    ];

    const rawFlavors = (product.flavors && product.flavors.length > 0)
        ? product.flavors
        : defaultFlavors;

    // Chuẩn hóa định dạng mảng object { name, image } với đường dẫn root-relative
    const flavors = rawFlavors.map(f => {
        if (typeof f === 'string') {
            const fLower = f.toLowerCase();
            let img = '/tai-nguyen/donut-choco.webp';
            if (fLower.includes('trắng') || fLower.includes('white') || fLower.includes('vani')) img = '/tai-nguyen/donut-vani.webp';
            else if (fLower.includes('matcha')) img = '/tai-nguyen/donut-matcha.webp';
            else if (fLower.includes('dâu')) img = '/tai-nguyen/donut-dau.webp';
            else if (fLower.includes('choco')) img = '/tai-nguyen/donut-choco.webp';
            return { name: f, image: img };
        }
        return { ...f, image: normImg(f.image) };
    });

    function getFlavorDisplayName(name) {
        if (window.KittenI18n && window.KittenI18n.getLang() === 'en') {
            if (name.includes('Choco')) return 'Choco Flavor';
            if (name.includes('Vani') || name.includes('White')) return 'Vanilla Flavor';
            if (name.includes('Matcha')) return 'Matcha Flavor';
            if (name.includes('Dâu')) return 'Strawberry Flavor';
        }
        return name;
    }

    function getToppingDisplayName(name) {
        if (window.KittenI18n && window.KittenI18n.getLang() === 'en') {
            if (name.includes('Oreo')) return 'Oreo Crumbs';
            if (name.includes('điều')) return 'Cashew Nuts';
            if (name.includes('Marshmallow')) return 'Marshmallow';
            if (name.includes('chocolate') || name.includes('Socola')) return 'Chocolate Chips';
            if (name.includes('dâu') || name.includes('Dâu')) return 'Dried Strawberry';
            if (name.includes('cốm') || name.includes('Cốm')) return 'Rainbow Sprinkles';
        }
        return name;
    }

    selectedFlavor = flavors[0].name;
    selectedFlavorImage = normImg(flavors[0].image || gallery[0]);
    if (flavorDisplay) flavorDisplay.textContent = getFlavorDisplayName(selectedFlavor);
    // Keep SSR hero image on initial render to prevent double image download for LCP
    if (!isInitialProductRender) {
        selectMainImage(selectedFlavorImage);
    }
    isInitialProductRender = false;

    if (flavorContainer) {
        flavorContainer.innerHTML = '';
        flavors.forEach((flavorObj, index) => {
            const pill = document.createElement('button');
            pill.type = 'button';
            pill.className = `flavor-pill visual-pill ${index === 0 ? 'active' : ''}`;

            const displayName = getFlavorDisplayName(flavorObj.name);
            const normalizedFlavorImg = normImg(flavorObj.image);
            const thumbFlavorImg = getThumbFlavorImg(normalizedFlavorImg);

            pill.innerHTML = `
                <img src="${thumbFlavorImg}" alt="" class="flavor-mini-thumb" width="32" height="32" decoding="async">
                <span>${displayName}</span>
                <i class="fas fa-check checkmark"></i>
            `;

            pill.addEventListener('click', () => {
                document.querySelectorAll('.flavor-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                selectedFlavor = flavorObj.name;
                selectedFlavorImage = normalizedFlavorImg;
                if (flavorDisplay) flavorDisplay.textContent = getFlavorDisplayName(flavorObj.name);

                // Tự động chuyển đổi hình ảnh minh họa tương ứng với vị đã chọn
                selectMainImage(normalizedFlavorImg);
            });

            flavorContainer.appendChild(pill);
        });
    }

    // 6. Toppings Selector (+3.000đ / loại)
    const toppingsGroup = document.getElementById('pdpToppingsGroup');
    const toppingContainer = document.getElementById('toppingSelector');
    const toppingCountEl = document.getElementById('selectedToppingsCount');

    const defaultToppings = [
        { id: 'top_oreo', name: 'Vụn Oreo', price: 3000 },
        { id: 'top_cashew', name: 'Hạt điều', price: 3000 },
        { id: 'top_marshmallow', name: 'Marshmallow', price: 3000 },
        { id: 'top_choco_chips', name: 'Vụn chocolate', price: 3000 },
        { id: 'top_dried_strawberry', name: 'Dâu tây sấy vụn', price: 3000 },
        { id: 'top_sprinkles', name: 'Hạt cốm', price: 3000 }
    ];

    const toppingsList = (product.toppings && product.toppings.length > 0)
        ? product.toppings
        : (product.id === 'menu_1' ? defaultToppings : []);

    selectedToppings = [];

    if (toppingsList.length === 0) {
        if (toppingsGroup) toppingsGroup.style.display = 'none';
    } else {
        if (toppingsGroup) toppingsGroup.style.display = 'block';
        if (toppingContainer) {
            toppingContainer.innerHTML = '';
            toppingsList.forEach(top => {
                const pill = document.createElement('button');
                pill.type = 'button';
                pill.className = 'topping-pill';
                const dispTopName = getToppingDisplayName(top.name);
                const dispTopPrice = isEn ? '+$0.12' : '+3k';

                pill.innerHTML = `
                    <span class="topping-check"><i class="fas fa-check"></i></span>
                    <span class="topping-name">${dispTopName}</span>
                    <span class="topping-price">${dispTopPrice}</span>
                `;

                pill.addEventListener('click', () => {
                    const idx = selectedToppings.indexOf(top.name);
                    if (idx > -1) {
                        selectedToppings.splice(idx, 1);
                        pill.classList.remove('active');
                    } else {
                        selectedToppings.push(top.name);
                        pill.classList.add('active');
                    }

                    if (toppingCountEl) {
                        toppingCountEl.textContent = `${isEn ? 'Selected:' : 'Đã chọn:'} ${selectedToppings.length}`;
                    }

                    updateSubtotalPreview();
                });

                toppingContainer.appendChild(pill);
            });
        }
    }

    // 7. Details Tab Content
    const details = product.details || {};
    const ingEl = document.getElementById('pdpDetailIngredients');
    if (ingEl) {
        ingEl.textContent = details.ingredients || (isEn 
            ? 'Premium Japanese flour, New Zealand butter, natural yeast, fresh eggs, pure Belgian chocolate.'
            : 'Bột mì Nhật cao cấp, Bơ lạt New Zealand, Men tự nhiên, Trứng gà tươi, Socola Bỉ nguyên chất.');
    }

    const shelfEl = document.getElementById('pdpDetailShelfLife');
    if (shelfEl) {
        shelfEl.textContent = details.shelfLife || (isEn
            ? 'Best enjoyed on the same day, or keep chilled for 2-3 days in refrigerator.'
            : 'Ngon nhất trong ngày, bảo quản mát 2-3 ngày trong ngăn mát tủ lạnh.');
    }

    updateSubtotalPreview();

    if (window.KittenI18n && window.KittenI18n.applyTranslations) {
        window.KittenI18n.applyTranslations();
    }
}

function updateSubtotalPreview() {
    const qtyInput = document.getElementById('pdpQtyInput');
    currentQuantity = parseInt(qtyInput.value, 10) || 1;
    if (currentQuantity < 1) currentQuantity = 1;
    if (currentQuantity > 99) currentQuantity = 99;
    qtyInput.value = currentQuantity;

    const basePrice = Number(currentProduct?.price) || 10000;
    const toppingsExtra = selectedToppings.length * 3000;
    const unitPrice = basePrice + toppingsExtra;

    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const priceFormatter = isEn ? (val) => window.KittenI18n.formatMoney(val) : formatCurrency;

    const priceEl = document.getElementById('pdpPrice');
    if (priceEl) {
        if (toppingsExtra > 0) {
            priceEl.innerHTML = `${priceFormatter(unitPrice)} <small style="font-size:0.9rem; color:#747d8c; font-weight:600;">(${formatCurrency(basePrice)} + ${formatCurrency(toppingsExtra)} topping)</small>`;
        } else {
            priceEl.textContent = priceFormatter(unitPrice);
        }
    }

    const subtotal = unitPrice * currentQuantity;
    const subtotalDisplay = document.getElementById('pdpSubtotalDisplay');
    if (subtotalDisplay) {
        subtotalDisplay.textContent = priceFormatter(subtotal);
    }
}

window.addEventListener('languageChanged', () => {
    if (currentProduct) {
        renderProductDetails(currentProduct);
    }
    if (window._currentRelatedProducts) {
        renderRelatedProducts(window._currentRelatedProducts);
    }
    updateSubtotalPreview();
    if (window.KittenI18n && window.KittenI18n.applyTranslations) {
        window.KittenI18n.applyTranslations();
    }
});

function setupEvents() {
    // Quantity Minus
    const btnMinus = document.getElementById('btnPdpQtyMinus');
    const btnPlus = document.getElementById('btnPdpQtyPlus');
    const qtyInput = document.getElementById('pdpQtyInput');

    if (btnMinus) {
        btnMinus.addEventListener('click', () => {
            if (currentQuantity > 1) {
                currentQuantity--;
                qtyInput.value = currentQuantity;
                updateSubtotalPreview();
            }
        });
    }

    if (btnPlus) {
        btnPlus.addEventListener('click', () => {
            if (currentQuantity < 99) {
                currentQuantity++;
                qtyInput.value = currentQuantity;
                updateSubtotalPreview();
            }
        });
    }

    if (qtyInput) {
        qtyInput.addEventListener('change', updateSubtotalPreview);
    }

    // Add To Cart
    const btnAdd = document.getElementById('btnAddToCart');
    if (btnAdd) {
        btnAdd.addEventListener('click', () => {
            if (!currentProduct || currentProduct.inStock === false || currentProduct.stockStatus === 'out_of_stock') return;

            const basePrice = Number(currentProduct.price) || 10000;
            const toppingsExtra = selectedToppings.length * 3000;
            const finalUnitPrice = basePrice + toppingsExtra;
            const isPreOrder = !!(currentProduct.isPreOrder || currentProduct.stockStatus === 'pre_order' || currentProduct.inStock === 'pre_order');

            window.KittenCart.addItem({
                id: currentProduct.id,
                name: currentProduct.name,
                basePrice: basePrice,
                price: finalUnitPrice,
                flavor: selectedFlavor,
                toppings: [...selectedToppings],
                image: normImg(selectedFlavorImage || currentProduct.image || '/tai-nguyen/donut-choco.webp'),
                quantity: currentQuantity,
                isPreOrder: isPreOrder
            }, true);
        });
    }

    // Buy Now
    const btnBuy = document.getElementById('btnBuyNow');
    if (btnBuy) {
        btnBuy.addEventListener('click', () => {
            if (!currentProduct || currentProduct.inStock === false || currentProduct.stockStatus === 'out_of_stock') return;

            const basePrice = Number(currentProduct.price) || 10000;
            const toppingsExtra = selectedToppings.length * 3000;
            const finalUnitPrice = basePrice + toppingsExtra;
            const isPreOrder = !!(currentProduct.isPreOrder || currentProduct.stockStatus === 'pre_order' || currentProduct.inStock === 'pre_order');

            window.KittenCart.addItem({
                id: currentProduct.id,
                name: currentProduct.name,
                basePrice: basePrice,
                price: finalUnitPrice,
                flavor: selectedFlavor,
                toppings: [...selectedToppings],
                image: normImg(selectedFlavorImage || currentProduct.image || '/tai-nguyen/donut-choco.webp'),
                quantity: currentQuantity,
                isPreOrder: isPreOrder
            }, false);

            window.location.href = '/cart.html';
        });
    }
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
    if (!products || products.length === 0) {
        grid.style.display = 'none';
        return;
    }

    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    const priceFormatter = isEn ? (v) => window.KittenI18n.formatMoney(v) : formatCurrency;

    products.forEach(rawItem => {
        const item = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(rawItem) : rawItem;
        const card = document.createElement('div');
        card.className = `menu-item ${item.isFeatured ? 'featured' : ''}`;
        const subtext = item.unitSubtext || (item.id === 'menu_1' 
            ? (isEn ? 'Flat 10K (~$0.40)' : 'Đồng giá 10K') 
            : ((item.id === 'menu_3' || item.id === 'menu_4') 
                ? (isEn ? 'Chilled Cake' : 'Bánh hũ lạnh') 
                : (isEn ? 'Freshly Baked' : 'Bánh nướng nóng')));

        card.innerHTML = `
            ${item.badge ? `<span class="hot-badge"><i class="fas fa-fire"></i> ${item.badge}</span>` : ''}
            <div class="menu-img">
                <a href="/san-pham/${rawItem.slug || rawItem.id}" aria-hidden="true" tabindex="-1">
                    <img src="${normImg(item.image)}" alt="" width="720" height="720" loading="lazy" decoding="async">
                </a>
            </div>
            <div class="menu-info">
                <span class="item-tag">${item.tag || (isEn ? '🍩 Cake' : '🍩 Món Bánh')}</span>
                <h3><a href="/san-pham/${rawItem.slug || rawItem.id}" style="color:inherit; text-decoration:none;">${item.name}</a></h3>
                <p>${item.description || ''}</p>
                <div class="menu-card-bottom">
                    <div class="menu-price-row">
                        <div class="menu-price">${priceFormatter(item.price)}</div>
                        <span class="menu-price-subtext">${subtext}</span>
                    </div>
                    <div class="menu-card-actions">
                        <a href="/san-pham/${rawItem.slug || rawItem.id}" class="menu-order-btn btn-view-detail" aria-label="${isEn ? 'View details for ' : 'Xem chi tiết '}${item.name}" title="${isEn ? 'View Cake Details' : 'Xem chi tiết bánh'}">
                            <i class="fas fa-eye"></i> ${isEn ? 'Details' : 'Chi tiết'}
                        </a>
                        ${(rawItem.stockStatus === 'pre_order' || rawItem.isPreOrder) ? `
                            <button type="button" class="menu-order-btn btn-quick-add-cart" data-item-id="${rawItem.id}" title="${isEn ? 'Pre-order Cake' : 'Đặt trước bánh'}">
                                <i class="fas fa-calendar-plus"></i> ${isEn ? 'Pre-order' : 'Đặt trước'}
                            </button>
                        ` : `
                            <button type="button" class="menu-order-btn btn-quick-add-cart" data-item-id="${rawItem.id}" title="${isEn ? 'Add to Cart' : 'Thêm vào giỏ hàng'}">
                                <i class="fas fa-cart-plus"></i> ${isEn ? 'Add to Cart' : 'Thêm giỏ'}
                            </button>
                        `}
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    if (window.KittenI18n && typeof window.KittenI18n.scanAndTranslateDynamic === 'function') {
        window.KittenI18n.scanAndTranslateDynamic(grid);
    }

    // Lắng nghe nút Thêm giỏ từ sản phẩm gợi ý
    grid.addEventListener('click', (e) => {
        const quickAddBtn = e.target.closest('.btn-quick-add-cart');
        if (quickAddBtn) {
            e.preventDefault();
            const itemId = quickAddBtn.getAttribute('data-item-id');
            const targetItem = products.find(p => p.id === itemId);
            if (targetItem && window.KittenCart) {
                let flavorName = isEn ? 'Signature Flavor' : 'Vị Chuẩn Signature';
                let itemImage = targetItem.image || 'tai-nguyen/donut-choco.jpg';
                if (targetItem.flavors && targetItem.flavors.length > 0) {
                    const f0 = targetItem.flavors[0];
                    if (typeof f0 === 'string') {
                        flavorName = f0;
                    } else if (f0 && f0.name) {
                        flavorName = f0.name;
                        if (f0.image) itemImage = f0.image;
                    }
                }
                const isItemPreOrder = !!(targetItem.isPreOrder || targetItem.stockStatus === 'pre_order' || targetItem.inStock === 'pre_order');
                window.KittenCart.addItem({
                    id: targetItem.id,
                    name: targetItem.name,
                    price: targetItem.price,
                    flavor: flavorName,
                    toppings: [],
                    image: itemImage,
                    quantity: 1,
                    isPreOrder: isItemPreOrder
                }, true);
            }
        }
    });
}

function formatCurrency(val) {
    if (isNaN(val)) return '0đ';
    if (window.KittenI18n && typeof window.KittenI18n.formatMoney === 'function') {
        return window.KittenI18n.formatMoney(val);
    }
    return Number(val).toLocaleString('vi-VN') + 'đ';
}

