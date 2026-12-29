let siteSettings = {
    paymentConfig: {
        bankId: 'VPB',
        bankName: 'VPBank (Ngân hàng TMCP Việt Nam Thịnh Vượng)',
        accountNumber: '1821004654',
        accountName: 'NGUYEN NGOC CAM VAN',
        qrImage: '/tai-nguyen/qr-vpbank.webp'
    },
    shippingConfig: {
        district7Fee: 20000,
        otherDistrictFee: 30000,
        freeShippingMin: 990000,
        district7FreeShippingMin: 500000
    }
};
let appliedVoucher = null;
let lastCalculatedTotal = 20000;

document.addEventListener('DOMContentLoaded', () => {
    initCartPage();
});

window.copyToClipboard = function(text, msg = 'Đã sao chép vào bộ nhớ tạm!') {
    const cleanText = (text || '').trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cleanText).then(() => {
            if (window.KittenCart && window.KittenCart.showToast) {
                window.KittenCart.showToast(msg);
            } else {
                alert(msg);
            }
        }).catch(() => fallbackCopy(cleanText, msg));
    } else {
        fallbackCopy(cleanText, msg);
    }
};

function fallbackCopy(cleanText, msg) {
    const input = document.createElement('input');
    input.value = cleanText;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    if (window.KittenCart && window.KittenCart.showToast) {
        window.KittenCart.showToast(msg);
    } else {
        alert(msg);
    }
}

let hasTrackedBeginCheckout = false;

function trackGaEvent(eventName, params) {
    try {
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, params || {});
        }
    } catch (e) {}
}

function buildGaItems(items) {
    return (Array.isArray(items) ? items : []).map(it => ({
        item_id: it.id || '',
        item_name: it.name || '',
        item_variant: `${it.flavor || 'Gold'}${it.letter ? ' - ' + it.letter : ''}`,
        price: Number(it.price) || 0,
        quantity: Number(it.quantity) || 1
    }));
}

async function initCartPage() {
    try {
        renderCartTable();
        setupCheckoutEvents();
        if (!hasTrackedBeginCheckout && window.KittenCart) {
            const initItems = window.KittenCart.getItems();
            if (initItems.length > 0) {
                hasTrackedBeginCheckout = true;
                trackGaEvent('begin_checkout', {
                    currency: 'VND',
                    value: window.KittenCart.getSubtotal(),
                    items: buildGaItems(initItems)
                });
            }
        }
    } catch (errRender) {
        console.error('Lỗi khởi tạo giao diện giỏ hàng:', errRender);
    }

    let loadedData = null;
    let localTime = 0;
    const savedLocal = localStorage.getItem('kittencharm_site_data');
    if (savedLocal) {
        try {
            loadedData = JSON.parse(savedLocal);
            localTime = parseInt(localStorage.getItem('kittencharm_site_data_time') || '0', 10);
        } catch(e) {}
    }

    try {
        if (!window.__KC_CONTENT_PROMISE__) { window.__KC_CONTENT_PROMISE__ = fetch('/api/content').then(r => r.ok ? r.json() : null).catch(() => null); }
        const cachedJson = await window.__KC_CONTENT_PROMISE__;
        const res = cachedJson ? { ok: true, json: async () => cachedJson } : { ok: false };
        if (res.ok) {
            const json = await res.json();
            if (json && json.data) {
                const apiTime = json.updatedAt || 0;
                if (!loadedData || apiTime >= localTime) {
                    loadedData = json.data;
                }
            }
        }
    } catch (e) {
        console.warn('Đang hoạt động ở chế độ local / offline');
    }

    if (!loadedData) {
        try {
            const resLocal = await fetch('/data/content.json');
            if (resLocal.ok) loadedData = await resLocal.json();
        } catch(e) {}
    }

    function applySettings(data) {
        if (!data) return;
        siteSettings = Object.assign({}, siteSettings, data);
        const g = data.general;
        if (g) {
            const contactList = document.querySelectorAll('.footer-links')[0];
            if (contactList) {
                const items = contactList.querySelectorAll('li');
                if (items[0] && g.address) items[0].innerHTML = `<i class="fas fa-map-marker-alt"></i> ${g.address}`;
                if (items[1] && g.hotline) items[1].innerHTML = `<i class="fas fa-phone-alt"></i> Hotline: <a href="tel:${g.hotline}" style="color:inherit; text-decoration:none;">${g.hotline}</a>`;
                if (items[2] && g.email) items[2].innerHTML = `<i class="fas fa-envelope"></i> Email: <a href="mailto:${g.email}" style="color:inherit; text-decoration:none;">${g.email}</a>`;
            }
        }
    }

    if (loadedData) {
        applySettings(loadedData);
        calculateAndRenderTotals();
    }

    window.addEventListener('storage', (e) => {
        if (e.key === 'kittencharm_site_data' || e.key === 'kittencharm_site_data_event') {
            const raw = localStorage.getItem('kittencharm_site_data');
            if (raw) {
                try {
                    applySettings(JSON.parse(raw));
                    calculateAndRenderTotals();
                } catch(err) {}
            }
        }
    });

    window.addEventListener('siteContentUpdated', () => {
        const raw = localStorage.getItem('kittencharm_site_data');
        if (raw) {
            try {
                applySettings(JSON.parse(raw));
                calculateAndRenderTotals();
            } catch(err) {}
        }
    });

    window.addEventListener('cart:updated', () => {
        renderCartTable();
    });

    window.addEventListener('languageChanged', () => {
        renderCartTable();
        calculateAndRenderTotals();
        if (window.KittenI18n && window.KittenI18n.applyTranslations) {
            window.KittenI18n.applyTranslations();
        }
    });
}

function formatAddonsHtml(item) {
    const rawList = item.toppings || [];
    if (!Array.isArray(rawList) || rawList.length === 0) return '';
    const names = rawList.map(t => (typeof t === 'object' && t !== null) ? `${t.name} (+${window.formatVNCurrency(t.price || 0)})` : String(t));
    const totalAddon = rawList.reduce((sum, t) => sum + ((typeof t === 'object' && t !== null) ? Number(t.price || 0) : 0), 0);
    const extraText = totalAddon > 0 ? ` <span style="color:#c2186e; font-weight:700;">(+${window.formatVNCurrency(totalAddon)})</span>` : '';
    return `<div class="prod-toppings" style="font-size:0.8rem; color:#6b535f; margin-top:3px;"><i class="fas fa-gift" style="color:#c9a24b;"></i> <strong style="color:#23141c;">${names.join(', ')}</strong>${extraText}</div>`;
}

const ALPHABET_CART = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
function getLetterInventoryForCartItem(item) {
    const products = siteSettings?.menu?.items || [];
    const prod = products.find(p => p.id === item.id);
    const fallbackSt = (prod && (prod.stockStatus === 'in_stock' || prod.inStock === true)) ? 'in_stock' : 'pre_order';
    let rawInv = {};
    if (prod && Array.isArray(prod.flavors)) {
        const matchedFlavor = prod.flavors.find(f => (typeof f === 'string' ? f : f.name) === item.flavor) || prod.flavors[0];
        if (matchedFlavor && typeof matchedFlavor === 'object' && matchedFlavor.letterInventory) {
            rawInv = matchedFlavor.letterInventory;
        }
    }
    const out = {};
    ALPHABET_CART.forEach(l => {
        const st = rawInv[l];
        out[l] = (st === 'in_stock' || st === 'pre_order' || st === 'out_of_stock') ? st : fallbackSt;
    });
    return out;
}

function renderCartTable() {
    const items = window.KittenCart ? window.KittenCart.getItems() : [];
    const emptyState = document.getElementById('cartEmptyState');
    const form = document.getElementById('checkoutForm');
    const tbody = document.getElementById('cartTableBody');
    const totalBadge = document.getElementById('cartTotalItemsBadge');
    const comboAlert = document.getElementById('cartComboAlert');

    if (!tbody) return;

    if (items.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        if (form) form.style.display = 'none';
        return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (form) form.style.display = 'grid';

    if (totalBadge) totalBadge.textContent = window.KittenCart.getTotalCount();

    const promo = window.KittenCart.getPromoBuy5Get1();
    const isEn = window.KittenI18n?.getLang() === 'en';
    if (comboAlert) {
        if (promo.eligible) {
            const names = promo.freeItems.map(f => `${f.name}${f.flavor ? ` (${f.flavor})` : ''}`).join(', ');
            comboAlert.innerHTML = isEn
                ? `👑 <b>VIP PRIVILEGE APPLIED:</b> With <b>${promo.totalCount} items</b> in your bag, you enjoy <b>10% OFF</b> the lowest-priced piece (<span style="text-decoration:underline;">${names}</span> — Saved <b>${window.formatVNCurrency(promo.discountAmount)}</b>)!`
                : `👑 <b>ĐẶC QUYỀN VIP ĐÃ ÁP DỤNG:</b> Túi đồ có <b>${promo.totalCount} sản phẩm</b>! Tự động <b>GIẢM 10%</b> cho thiết kế có giá thấp nhất (<span style="text-decoration:underline;">${names}</span> — Tiết kiệm <b>${window.formatVNCurrency(promo.discountAmount)}</b>)!`;
            comboAlert.className = 'cart-promo-banner success';
            comboAlert.style.display = 'block';
        } else {
            comboAlert.innerHTML = isEn
                ? `💎 Add <b>${promo.neededForNext} more piece</b> to unlock <b>10% OFF</b> the lowest-priced item in your bag!`
                : `💎 Chọn thêm <b>${promo.neededForNext} thiết kế nữa</b> để nhận ngay <b>ĐẶC QUYỀN GIẢM 10%</b> sản phẩm có giá thấp nhất!`;
            comboAlert.className = 'cart-promo-banner info';
            comboAlert.style.display = 'block';
        }
    }

    const discountedIdxSet = new Set(promo.freeItems.map(f => f.itemIndex));

    const hasAnyPreOrder = items.some(it => it.letterStatus ? it.letterStatus === 'pre_order' : !!(it.isPreOrder || it.stockStatus === 'pre_order' || it.inStock === 'pre_order'));
    const preorderBanner = document.getElementById('cartPreorderBanner');
    if (preorderBanner) {
        preorderBanner.style.display = hasAnyPreOrder ? 'flex' : 'none';
        const span = preorderBanner.querySelector('span');
        if (span) {
            span.textContent = isEn
                ? 'Pre-order items in bag: Estimated preparation & delivery time is 10–15 days from order confirmation.'
                : 'Đơn hàng có sản phẩm Pre-order: Thời gian chuẩn bị & giao hàng dự kiến từ 10–15 ngày kể từ khi xác nhận đơn.';
        }
    }

    tbody.innerHTML = '';
    items.forEach((item, index) => {
        const tr = document.createElement('tr');
        const lineTotal = Number(item.price) * Number(item.quantity);
        const prodName = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProductName(item.name) : item.name;
        const flavorName = item.flavor || (isEn ? 'Standard Edition' : 'Phiên bản chuẩn');
        const addonsHtml = formatAddonsHtml(item);
        const vipTag = discountedIdxSet.has(index)
            ? `<div class="prod-free-tag" style="display:inline-flex; align-items:center; gap:5px; font-size:0.75rem; font-weight:700; color:#0f9d58; background:#e8f8f0; padding:2px 8px; border-radius:8px; margin-top:4px;"><i class="fas fa-crown"></i> ${isEn ? 'VIP -10% applied' : 'Áp dụng VIP -10%'}</div>`
            : '';

        const isPreOrder = item.letterStatus ? item.letterStatus === 'pre_order' : !!(item.isPreOrder || item.stockStatus === 'pre_order' || item.inStock === 'pre_order');
        const currentLetter = String(item.letter || 'A').toUpperCase().slice(0, 1);
        const letterInv = getLetterInventoryForCartItem(item);
        const preOrderBadge = isPreOrder
            ? `<span style="display:inline-block; font-size:0.73rem; background:#fff5dc; color:#8a5c12; border:1px solid #dec07c; padding:1px 7px; border-radius:999px; font-weight:700; margin-left:4px;"><i class="fas fa-calendar-alt"></i> ${isEn ? 'Pre-order 10–15d' : 'Pre-order 10–15 ngày'}</span>`
            : `<span style="display:inline-block; font-size:0.73rem; background:#eef8f2; color:#2f7d4e; border:1px solid #b7e2c7; padding:1px 7px; border-radius:999px; font-weight:700; margin-left:4px;"><i class="fas fa-check-circle"></i> ${isEn ? 'In Stock' : 'Có sẵn'}</span>`;

        const letterOptionsHtml = ALPHABET_CART.map(l => {
            const st = letterInv[l] || 'pre_order';
            const stLabel = st === 'in_stock' ? (isEn ? 'In Stock' : 'Có sẵn') : (st === 'out_of_stock' ? (isEn ? 'Sold Out' : 'Hết') : 'Pre-order');
            const disabledAttr = (st === 'out_of_stock' && l !== currentLetter) ? 'disabled' : '';
            const selectedAttr = l === currentLetter ? 'selected' : '';
            return `<option value="${l}" data-status="${st}" ${selectedAttr} ${disabledAttr}>Chữ ${l} • ${stLabel}</option>`;
        }).join('');

        tr.innerHTML = `
            <td>
                <div class="cart-table-prod">
                    <img src="${item.image}" alt="${prodName}">
                    <div>
                        <h4 class="prod-name">${prodName} ${preOrderBadge}</h4>
                        <span class="prod-flavor"><i class="fas fa-gem" style="color:#c8a055;"></i> ${flavorName}</span>
                        <div class="cart-letter-editor">
                            <label class="cart-letter-label" for="cartLetter-${index}"><i class="fas fa-font"></i> Charm:</label>
                            <select id="cartLetter-${index}" class="cart-letter-select" data-index="${index}">${letterOptionsHtml}</select>
                        </div>
                        ${addonsHtml}
                        ${vipTag}
                    </div>
                </div>
            </td>
            <td class="prod-unit-price">${window.formatVNCurrency(item.price)}</td>
            <td style="text-align:center;">
                <div class="cart-qty-ctrl-table">
                    <button type="button" class="btn-tb-minus" data-index="${index}"><i class="fas fa-minus"></i></button>
                    <input type="number" class="tb-qty-input" data-index="${index}" value="${item.quantity}" min="1" max="99">
                    <button type="button" class="btn-tb-plus" data-index="${index}"><i class="fas fa-plus"></i></button>
                </div>
            </td>
            <td class="prod-line-total" style="text-align:right;">${window.formatVNCurrency(lineTotal)}</td>
            <td style="text-align:center;">
                <button type="button" class="btn-tb-remove" data-index="${index}" title="${isEn ? 'Remove' : 'Xóa sản phẩm'}">&times;</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    calculateAndRenderTotals();
}

function calculateAndRenderTotals() {
    const subtotal = window.KittenCart ? window.KittenCart.getSubtotal() : 0;
    const subtotalEl = document.getElementById('summarySubtotal');
    const shippingEl = document.getElementById('summaryShipping');
    const comboRow = document.getElementById('summaryComboRow');
    const comboEl = document.getElementById('summaryComboDiscount');
    const comboDetail = document.getElementById('summaryComboDetail');
    const discountRow = document.getElementById('summaryDiscountRow');
    const discountEl = document.getElementById('summaryDiscount');
    const totalEl = document.getElementById('summaryTotal');

    if (subtotalEl) subtotalEl.textContent = window.formatVNCurrency(subtotal);

    const areaSelect = document.getElementById('deliveryArea');
    const selectedArea = areaSelect ? areaSelect.value : 'q7';
    const selectedOpt = areaSelect ? areaSelect.options[areaSelect.selectedIndex] : null;
    let shippingFee = selectedOpt ? parseInt(selectedOpt.getAttribute('data-fee'), 10) : 20000;

    const isEn = window.KittenI18n?.getLang() === 'en';
    const isQ7 = selectedArea === 'q7';
    const isPickup = selectedArea === 'pickup';

    const freeShipMinGeneral = siteSettings?.shippingConfig?.freeShippingMin || 990000;
    const freeShipMinQ7 = siteSettings?.shippingConfig?.district7FreeShippingMin || 500000;
    const targetFreeMin = isQ7 ? freeShipMinQ7 : freeShipMinGeneral;

    const meterBox = document.getElementById('freeshipMeterBox');
    const meterText = document.getElementById('freeshipText');
    const meterFill = document.getElementById('freeshipProgressFill');

    if (meterBox && meterText && meterFill) {
        if (isPickup || subtotal === 0) {
            meterBox.style.display = 'none';
        } else {
            meterBox.style.display = 'block';
            const remaining = Math.max(0, targetFreeMin - subtotal);
            const percent = Math.min(100, Math.round((subtotal / targetFreeMin) * 100));
            meterFill.style.width = percent + '%';

            if (remaining === 0) {
                meterFill.style.background = 'linear-gradient(90deg, #2ed573 0%, #10ac84 100%)';
                meterText.innerHTML = `<i class="fas fa-check-circle" style="color:#0f9d58;"></i> <span style="color:#0f9d58; font-weight:700;">${
                    isEn
                        ? (isQ7 ? '🎉 Complimentary shipping unlocked for District 7!' : '🎉 Complimentary shipping unlocked!')
                        : (isQ7 ? '🎉 Đã đạt điều kiện MIỄN PHÍ SHIP Quận 7 (từ 500K)!' : '🎉 Đã đạt điều kiện MIỄN PHÍ SHIP (từ 990K)!')
                }</span>`;
            } else {
                meterFill.style.background = 'linear-gradient(90deg, #f48fb1 0%, #d81b7a 100%)';
                const remStr = window.formatVNCurrency(remaining);
                meterText.innerHTML = `<i class="fas fa-truck-moving" style="color:#c2186e;"></i> <span>${
                    isEn
                        ? `Add <b>${remStr}</b> more for <b>FREE SHIPPING</b> ${isQ7 ? '(District 7)' : ''}!`
                        : `Mua thêm <b>${remStr}</b> để được <b>MIỄN PHÍ SHIP</b> ${isQ7 ? '(nội thành Quận 7)' : ''}!`
                }</span>`;
            }
        }
    }

    if (!isPickup) {
        if (subtotal >= targetFreeMin && shippingFee > 0) {
            shippingFee = 0;
            const freeLabel = isQ7
                ? (isEn ? 'Free (D7 Orders ≥ 500K)' : 'Miễn phí (Đơn Q7 ≥ 500K)')
                : (isEn ? 'Free (Orders ≥ 990K)' : 'Miễn phí (Đơn ≥ 990K)');
            if (shippingEl) shippingEl.innerHTML = `<span style="color:#0f9d58;"><i class="fas fa-gift"></i> ${freeLabel}</span>`;
        } else {
            if (shippingEl) shippingEl.textContent = window.formatVNCurrency(shippingFee);
        }
    } else {
        if (shippingEl) shippingEl.innerHTML = `<span style="color:#0f9d58;">${isEn ? 'Free (Boutique pick-up)' : '0đ (Nhận tại boutique)'}</span>`;
    }

    const promo = window.KittenCart ? window.KittenCart.getPromoBuy5Get1() : { discountAmount: 0, eligible: false, freeItems: [] };
    const comboDiscount = promo.discountAmount || 0;

    if (comboDiscount > 0) {
        if (comboRow) comboRow.style.display = 'flex';
        if (comboEl) comboEl.textContent = `-${window.formatVNCurrency(comboDiscount)}`;
        if (comboDetail) {
            comboDetail.style.display = 'block';
            const names = promo.freeItems.map(f => `${f.name}`).join(', ');
            comboDetail.innerHTML = isEn ? `(10% off: <b>${names}</b>)` : `(Giảm 10% cho: <b>${names}</b>)`;
        }
    } else {
        if (comboRow) comboRow.style.display = 'none';
        if (comboDetail) comboDetail.style.display = 'none';
    }

    let voucherDiscount = 0;
    if (appliedVoucher) {
        voucherDiscount = appliedVoucher.discountAmount || 0;
        if (discountRow) {
            discountRow.style.display = 'flex';
            discountEl.textContent = `-${window.formatVNCurrency(voucherDiscount)}`;
        }
    } else {
        if (discountRow) discountRow.style.display = 'none';
    }

    const total = Math.max(0, subtotal - comboDiscount + shippingFee - voucherDiscount);
    lastCalculatedTotal = total;

    if (totalEl) totalEl.textContent = window.formatVNCurrency(total);
    const cardTransferTotalEl = document.getElementById('cardTransferTotal');
    if (cardTransferTotalEl) cardTransferTotalEl.textContent = window.formatVNCurrency(total);

    const paypalVndEl = document.getElementById('paypalTransferVnd');
    const paypalUsdEl = document.getElementById('paypalTransferUsd');
    if (paypalVndEl) paypalVndEl.textContent = window.formatVNCurrency(total);
    if (paypalUsdEl) {
        paypalUsdEl.textContent = `$${(total / 25000).toFixed(2)} USD`;
    }
}

function setupCheckoutEvents() {
    const areaSelect = document.getElementById('deliveryArea');
    const addressInput = document.getElementById('custAddress');

    if (areaSelect && addressInput) {
        areaSelect.addEventListener('change', () => {
            const isPickup = areaSelect.value === 'pickup';
            if (isPickup) {
                addressInput.required = false;
                if (!addressInput.value.trim() || addressInput.value.includes('Nhận trực tiếp')) {
                    addressInput.value = 'Nhận trực tiếp tại Boutique Kitten Charm (Quận 7, TP.HCM)';
                }
            } else {
                addressInput.required = true;
                if (addressInput.value.includes('Nhận trực tiếp')) addressInput.value = '';
            }
            calculateAndRenderTotals();
        });
    }

    document.addEventListener('click', (e) => {
        const minus = e.target.closest('.btn-tb-minus');
        if (minus) {
            const idx = parseInt(minus.getAttribute('data-index'), 10);
            const current = window.KittenCart.getItems()[idx]?.quantity || 1;
            window.KittenCart.updateQuantity(idx, current - 1);
            return;
        }
        const plus = e.target.closest('.btn-tb-plus');
        if (plus) {
            const idx = parseInt(plus.getAttribute('data-index'), 10);
            const current = window.KittenCart.getItems()[idx]?.quantity || 1;
            window.KittenCart.updateQuantity(idx, current + 1);
            return;
        }
        const remove = e.target.closest('.btn-tb-remove');
        if (remove) {
            const idx = parseInt(remove.getAttribute('data-index'), 10);
            window.KittenCart.removeItem(idx);
        }
    });

    document.addEventListener('change', (e) => {
        const qtyInput = e.target.closest('.tb-qty-input');
        if (qtyInput) {
            const idx = parseInt(qtyInput.getAttribute('data-index'), 10);
            const val = parseInt(qtyInput.value, 10);
            window.KittenCart.updateQuantity(idx, (isNaN(val) || val < 1) ? 1 : Math.min(val, 99));
            return;
        }
        const letterSelect = e.target.closest('.cart-letter-select');
        if (letterSelect) {
            const idx = parseInt(letterSelect.getAttribute('data-index'), 10);
            const selectedOpt = letterSelect.options[letterSelect.selectedIndex];
            const newLetter = letterSelect.value;
            const newStatus = selectedOpt?.getAttribute('data-status') || 'pre_order';
            if (newStatus === 'out_of_stock') return;
            if (window.KittenCart && window.KittenCart.updateItemLetter) {
                window.KittenCart.updateItemLetter(idx, newLetter, newStatus);
            }
        }
    });

    const btnClear = document.getElementById('btnClearCart');
    if (btnClear) {
        btnClear.addEventListener('click', () => {
            if (confirm('Bạn có chắc muốn xóa toàn bộ trang sức trong túi đồ?')) {
                window.KittenCart.clearCart();
            }
        });
    }

    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
    const bankQrBox = document.getElementById('checkoutBankQrBox');
    const paypalBox = document.getElementById('checkoutPaypalBox');
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            document.querySelectorAll('.payment-option-label').forEach(l => l.classList.remove('active'));
            radio.closest('.payment-option-label').classList.add('active');
            if (radio.value === 'banking') {
                if (bankQrBox) bankQrBox.style.display = 'block';
                if (paypalBox) paypalBox.style.display = 'none';
            } else if (radio.value === 'paypal') {
                if (bankQrBox) bankQrBox.style.display = 'none';
                if (paypalBox) paypalBox.style.display = 'block';
            } else {
                if (bankQrBox) bankQrBox.style.display = 'none';
                if (paypalBox) paypalBox.style.display = 'none';
            }
        });
    });

    const btnVoucher = document.getElementById('btnApplyVoucher');
    const voucherInput = document.getElementById('voucherCodeInput');
    const voucherFb = document.getElementById('voucherFeedback');

    async function applyVoucher(code) {
        if (!code) return;
        const subtotal = window.KittenCart.getSubtotal();
        try {
            const res = await fetch('/api/voucher/apply', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, subtotal })
            });
            const data = await res.json();
            if (res.ok && data.success) {
                appliedVoucher = data.voucher;
                voucherFb.className = 'voucher-feedback success';
                voucherFb.innerHTML = `<i class="fas fa-check-circle"></i> Đã áp dụng <b>${data.voucher.code}</b>: Giảm ${window.formatVNCurrency(data.voucher.discountAmount)}`;
                voucherFb.style.display = 'block';
                calculateAndRenderTotals();
            } else {
                appliedVoucher = null;
                voucherFb.className = 'voucher-feedback error';
                voucherFb.textContent = data.error || 'Mã ưu đãi không hợp lệ!';
                voucherFb.style.display = 'block';
                calculateAndRenderTotals();
            }
        } catch (e) {
            const up = code.toUpperCase();
            if (up === 'KITTEN10') {
                appliedVoucher = { code: 'KITTEN10', discountAmount: Math.round(subtotal * 0.1) };
                voucherFb.className = 'voucher-feedback success';
                voucherFb.innerHTML = `<i class="fas fa-check-circle"></i> Đã áp dụng <b>KITTEN10</b>: Giảm ${window.formatVNCurrency(appliedVoucher.discountAmount)}`;
                voucherFb.style.display = 'block';
            } else if (up === 'FREESHIPQ7') {
                appliedVoucher = { code: 'FREESHIPQ7', discountAmount: 20000 };
                voucherFb.className = 'voucher-feedback success';
                voucherFb.innerHTML = `<i class="fas fa-check-circle"></i> Đã áp dụng <b>FREESHIPQ7</b>: Giảm 20.000đ`;
                voucherFb.style.display = 'block';
            } else if (up === 'CHARM50') {
                appliedVoucher = { code: 'CHARM50', discountAmount: Math.min(50000, subtotal) };
                voucherFb.className = 'voucher-feedback success';
                voucherFb.innerHTML = `<i class="fas fa-check-circle"></i> Đã áp dụng <b>CHARM50</b>: Giảm ${window.formatVNCurrency(appliedVoucher.discountAmount)}`;
                voucherFb.style.display = 'block';
            } else {
                voucherFb.className = 'voucher-feedback error';
                voucherFb.textContent = 'Mã ưu đãi không hợp lệ!';
                voucherFb.style.display = 'block';
            }
            calculateAndRenderTotals();
        }
    }

    if (btnVoucher && voucherInput) {
        btnVoucher.addEventListener('click', () => applyVoucher(voucherInput.value.trim()));
    }

    document.querySelectorAll('.chip-voucher').forEach(chip => {
        chip.addEventListener('click', () => {
            const code = chip.getAttribute('data-code');
            if (voucherInput) voucherInput.value = code;
            applyVoucher(code);
        });
    });

    const form = document.getElementById('checkoutForm');
    const btnPlaceOrder = document.getElementById('btnPlaceOrder');
    const errBox = document.getElementById('checkoutErrorMsg');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const customerName = document.getElementById('custName').value.trim();
            const phone = document.getElementById('custPhone').value.trim();
            const addressInput = document.getElementById('custAddress');
            const areaSelect = document.getElementById('deliveryArea');
            const isPickup = areaSelect ? areaSelect.value === 'pickup' : false;
            let address = addressInput ? addressInput.value.trim() : '';

            if (isPickup && !address) {
                address = 'Nhận trực tiếp tại Boutique Kitten Charm (Quận 7, TP.HCM)';
            }
            if (!customerName) {
                if (errBox) { errBox.textContent = 'Vui lòng nhập họ và tên người nhận!'; errBox.style.display = 'block'; }
                document.getElementById('custName').focus();
                return;
            }
            if (!phone || phone.length < 9) {
                if (errBox) { errBox.textContent = 'Vui lòng cung cấp số điện thoại chính xác để boutique liên hệ giao hàng!'; errBox.style.display = 'block'; }
                document.getElementById('custPhone').focus();
                return;
            }
            if (!isPickup && !address) {
                if (errBox) { errBox.textContent = 'Vui lòng nhập địa chỉ nhận hàng chi tiết!'; errBox.style.display = 'block'; }
                if (addressInput) addressInput.focus();
                return;
            }

            const district = areaSelect ? areaSelect.options[areaSelect.selectedIndex].text : 'Quận 7';
            const timeChoice = document.getElementById('deliveryTime').value;
            const greeting = document.getElementById('custGreeting').value.trim();
            const rawNote = document.getElementById('custNote').value.trim();
            const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'cod';

            const items = window.KittenCart.getItems();
            if (items.length === 0) {
                alert('Túi đồ đang trống! Vui lòng chọn sản phẩm trước khi đặt hàng.');
                return;
            }

            let fullNote = [];
            if (greeting) fullNote.push(`[Thiệp sáp / Khắc tên: ${greeting}]`);
            if (timeChoice !== 'now') fullNote.push(`[Giờ hẹn: ${timeChoice}]`);
            if (rawNote) fullNote.push(rawNote);

            const subtotal = window.KittenCart.getSubtotal();
            const selectedAreaVal = areaSelect ? areaSelect.value : 'q7';
            let shippingFee = areaSelect ? parseInt(areaSelect.options[areaSelect.selectedIndex].getAttribute('data-fee'), 10) : 20000;
            const isQ7 = selectedAreaVal === 'q7';
            const freeShipMinGeneral = siteSettings?.shippingConfig?.freeShippingMin || 990000;
            const freeShipMinQ7 = siteSettings?.shippingConfig?.district7FreeShippingMin || 500000;
            const targetFreeMin = isQ7 ? freeShipMinQ7 : freeShipMinGeneral;
            if (!isPickup && subtotal >= targetFreeMin && shippingFee > 0) shippingFee = 0;

            const promo = window.KittenCart.getPromoBuy5Get1();
            const comboDiscount = promo.discountAmount || 0;
            const voucherDiscount = appliedVoucher ? (appliedVoucher.discountAmount || 0) : 0;
            const totalDiscount = comboDiscount + voucherDiscount;
            const total = Math.max(0, subtotal - comboDiscount + shippingFee - voucherDiscount);

            let comboFreeDesc = '';
            if (promo.eligible && promo.freeItems.length > 0) {
                comboFreeDesc = `Giảm 10% món thấp nhất: ${promo.freeItems.map(f => f.name).join(', ')}`;
            }

            btnPlaceOrder.disabled = true;
            btnPlaceOrder.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi đơn hàng...';
            if (errBox) errBox.style.display = 'none';

            const orderPayload = {
                customerName,
                phone,
                address,
                district,
                note: fullNote.join(' - '),
                paymentMethod,
                items,
                subtotal,
                shippingFee,
                discount: totalDiscount,
                comboDiscount,
                comboFreeDescription: comboFreeDesc,
                total,
                voucherCode: appliedVoucher?.code || ''
            };

            try {
                const res = await fetch('/api/orders', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(orderPayload)
                });
                const resJson = await res.json();
                if (res.ok && resJson.success) {
                    const finalOrder = resJson.order || Object.assign({ id: resJson.orderId }, orderPayload);
                    trackGaEvent('purchase', {
                        transaction_id: finalOrder.id || resJson.orderId || ('KC-' + Date.now()),
                        currency: 'VND',
                        value: Number(finalOrder.total) || total,
                        shipping: Number(finalOrder.shippingFee) || shippingFee,
                        coupon: finalOrder.voucherCode || '',
                        items: buildGaItems(items)
                    });
                    window.KittenCart.clearCart();
                    showOrderSuccessModal(finalOrder);
                    return;
                } else {
                    throw new Error(resJson.error || 'Máy chủ phản hồi lỗi khi tạo đơn');
                }
            } catch (err) {
                const localOrderId = 'KC-' + Date.now().toString().slice(-5);
                const fallbackOrder = Object.assign({ id: localOrderId, status: 'pending', createdAt: new Date().toISOString() }, orderPayload);
                try {
                    const rawList = localStorage.getItem('kittencharm_offline_orders');
                    const list = rawList ? JSON.parse(rawList) : [];
                    list.unshift(fallbackOrder);
                    localStorage.setItem('kittencharm_offline_orders', JSON.stringify(list));
                } catch(storageErr) {}
                window.KittenCart.clearCart();
                showOrderSuccessModal(fallbackOrder);
            } finally {
                btnPlaceOrder.disabled = false;
                btnPlaceOrder.innerHTML = '<i class="fas fa-paper-plane"></i> Hoàn Tất Đặt Hàng';
            }
        });
    }
}

function showOrderSuccessModal(order) {
    const modal = document.getElementById('orderSuccessModal');
    if (!modal) return;

    document.getElementById('successOrderId').textContent = '#' + (order.id || 'MR-12345');
    document.getElementById('successCustName').textContent = order.customerName || 'Quý khách';
    document.getElementById('successCustPhone').textContent = order.phone || '';
    document.getElementById('successCustAddress').textContent = order.address || 'Quận 7';
    document.getElementById('successTotal').textContent = window.formatVNCurrency(order.total || 0);

    const methodEl = document.getElementById('successPaymentMethod');
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    if (order.paymentMethod === 'paypal') {
        if (methodEl) methodEl.textContent = 'PayPal (emmeoVN)';
    } else if (order.paymentMethod === 'banking') {
        if (methodEl) methodEl.textContent = isEn ? 'VietQR Bank Transfer' : 'Chuyển khoản VietQR';
    } else {
        if (methodEl) methodEl.textContent = isEn ? 'Cash on Delivery (COD)' : 'Tiền mặt khi nhận hàng (COD)';
    }

    const trackBtn = document.getElementById('btnSuccessTrackOrder');
    if (trackBtn && order.id) {
        trackBtn.href = `/order-tracking?query=${encodeURIComponent(order.id)}`;
    }

    const qrBox = document.getElementById('successQrBox');
    const paypalSuccessBox = document.getElementById('successPaypalBox');

    if (order.paymentMethod === 'banking') {
        if (paypalSuccessBox) paypalSuccessBox.style.display = 'none';
        const bankConfig = siteSettings?.paymentConfig || {
            bankId: 'VPB',
            bankName: 'VPBank (Ngân hàng TMCP Việt Nam Thịnh Vượng)',
            accountNumber: '1821004654',
            accountName: 'NGUYEN NGOC CAM VAN',
            qrImage: '/tai-nguyen/qr-vpbank.webp'
        };
        const bName = document.getElementById('modalBankName');
        if (bName) bName.textContent = bankConfig.bankName || 'VPBank';
        const bAcc = document.getElementById('modalAccNum');
        if (bAcc) bAcc.textContent = bankConfig.accountNumber || '1821004654';
        const bOwner = document.getElementById('modalAccName');
        if (bOwner) bOwner.textContent = bankConfig.accountName || 'NGUYEN NGOC CAM VAN';
        const bAmt = document.getElementById('modalAmount');
        if (bAmt) {
            bAmt.textContent = window.formatVNCurrency(order.total || 0);
            bAmt.setAttribute('data-raw', order.total || 0);
        }
        const bContent = document.getElementById('modalTransferContent');
        if (bContent) bContent.textContent = `${order.id}`;
        const successQr = document.getElementById('successQrImg');
        if (successQr) {
            successQr.src = `https://img.vietqr.io/image/${bankConfig.bankId || 'VPB'}-${bankConfig.accountNumber || '1821004654'}-compact2.png?amount=${order.total || 0}&addInfo=${encodeURIComponent(order.id || '')}&accountName=${encodeURIComponent(bankConfig.accountName || 'NGUYEN NGOC CAM VAN')}`;
            successQr.onerror = () => { successQr.src = bankConfig.qrImage || '/tai-nguyen/qr-vpbank.webp'; };
        }
        if (qrBox) qrBox.style.display = 'block';
    } else if (order.paymentMethod === 'paypal') {
        if (qrBox) qrBox.style.display = 'none';
        if (paypalSuccessBox) {
            paypalSuccessBox.style.display = 'block';
            const totalVal = order.total || 0;
            const pVnd = document.getElementById('modalPaypalAmountVnd');
            const pUsd = document.getElementById('modalPaypalAmountUsd');
            const pContent = document.getElementById('modalPaypalContent');
            if (pVnd) pVnd.textContent = window.formatVNCurrency(totalVal);
            if (pUsd) pUsd.textContent = `$${(totalVal / 25000).toFixed(2)} USD`;
            if (pContent) pContent.textContent = `MR ${order.id || ''}`;
        }
    } else {
        if (qrBox) qrBox.style.display = 'none';
        if (paypalSuccessBox) paypalSuccessBox.style.display = 'none';
    }

    if (window.KittenI18n && window.KittenI18n.applyTranslations) {
        window.KittenI18n.applyTranslations();
    }
    modal.style.display = 'flex';
}
