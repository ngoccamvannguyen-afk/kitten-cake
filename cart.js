// Kitten Charm - Cart Engine & Mini-Cart Drawer Controller
(function(window) {
    'use strict';

    const CART_STORAGE_KEY = 'kittencharm_cart_v1';

    const MaisonCart = {
        getItems() {
            try {
                const data = localStorage.getItem(CART_STORAGE_KEY);
                return data ? JSON.parse(data) : [];
            } catch (e) {
                console.error('Lỗi đọc túi đồ từ localStorage:', e);
                return [];
            }
        },

        saveItems(items) {
            try {
                localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
                this.notifyUpdate();
            } catch (e) {
                console.error('Lỗi lưu túi đồ vào localStorage:', e);
            }
        },

        normalizeAddons(rawAddons) {
            if (!Array.isArray(rawAddons)) return [];
            return rawAddons.map(a => {
                if (typeof a === 'object' && a !== null) {
                    return { name: String(a.name || ''), price: Number(a.price) || 0 };
                }
                return { name: String(a), price: 0 };
            }).sort((a, b) => a.name.localeCompare(b.name));
        },

        addItem(item, openDrawerAfterAdd = true) {
            const items = this.getItems();
            const flavor = item.flavor || 'Gold';
            const letter = String(item.letter || 'A').toUpperCase().slice(0, 1);
            const letterStatus = (item.letterStatus === 'in_stock' || item.letterStatus === 'pre_order')
                ? item.letterStatus
                : (item.isPreOrder ? 'pre_order' : 'pre_order');
            const toppings = this.normalizeAddons(item.toppings || item.addons || []);
            const quantity = parseInt(item.quantity, 10) || 1;
            const addonKey = JSON.stringify(toppings.map(t => t.name));

            const existingIndex = items.findIndex(i => {
                const iTop = this.normalizeAddons(i.toppings || i.addons || []);
                return i.id === item.id &&
                       (i.flavor || '') === flavor &&
                       String(i.letter || 'A').toUpperCase() === letter &&
                       JSON.stringify(iTop.map(t => t.name)) === addonKey;
            });

            if (existingIndex > -1) {
                items[existingIndex].quantity += quantity;
                items[existingIndex].letterStatus = letterStatus;
                items[existingIndex].isPreOrder = letterStatus === 'pre_order';
            } else {
                items.push({
                    id: item.id,
                    name: item.name,
                    price: Number(item.price) || 0,
                    basePrice: Number(item.basePrice) || Number(item.price) || 0,
                    flavor: flavor,
                    letter: letter,
                    letterStatus: letterStatus,
                    toppings: toppings,
                    addonTotal: Number(item.addonTotal) || toppings.reduce((s, t) => s + t.price, 0),
                    image: item.image || '/tai-nguyen/products/coquette-1.webp',
                    quantity: quantity,
                    isPreOrder: letterStatus === 'pre_order'
                });
            }

            this.saveItems(items);
            try {
                if (typeof window.gtag === 'function') {
                    window.gtag('event', 'add_to_cart', {
                        currency: 'VND',
                        value: (Number(item.price) || 0) * quantity,
                        items: [{
                            item_id: item.id || '',
                            item_name: item.name || '',
                            item_variant: `${flavor} - ${letter}`,
                            price: Number(item.price) || 0,
                            quantity: quantity
                        }]
                    });
                }
            } catch (e) {}
            const statusText = letterStatus === 'in_stock' ? 'Có sẵn' : 'Pre-order';
            const addonText = toppings.length > 0 ? ` (+${toppings.map(t => t.name).join(', ')})` : '';
            this.showToast(`Đã thêm <b>${item.name}</b> (${flavor} • Chữ ${letter} - ${statusText}${addonText}) vào túi đồ!`);

            if (openDrawerAfterAdd) {
                this.openDrawer();
            }
        },

        updateItemLetter(index, newLetter, newStatus) {
            const items = this.getItems();
            if (index < 0 || index >= items.length) return;
            const cleanLetter = String(newLetter || 'A').toUpperCase().slice(0, 1);
            const cleanStatus = newStatus === 'in_stock' ? 'in_stock' : 'pre_order';
            const target = items[index];
            const targetAddonKey = JSON.stringify(this.normalizeAddons(target.toppings || target.addons || []).map(t => t.name));

            // Check if another row already has the exact same product + variant + new letter + addons
            const dupIdx = items.findIndex((other, idx) => {
                if (idx === index) return false;
                const oAddonKey = JSON.stringify(this.normalizeAddons(other.toppings || other.addons || []).map(t => t.name));
                return other.id === target.id &&
                       (other.flavor || '') === (target.flavor || '') &&
                       String(other.letter || 'A').toUpperCase() === cleanLetter &&
                       oAddonKey === targetAddonKey;
            });

            if (dupIdx > -1) {
                items[dupIdx].quantity += target.quantity;
                items[dupIdx].letterStatus = cleanStatus;
                items[dupIdx].isPreOrder = cleanStatus === 'pre_order';
                items.splice(index, 1);
            } else {
                target.letter = cleanLetter;
                target.letterStatus = cleanStatus;
                target.isPreOrder = cleanStatus === 'pre_order';
            }

            this.saveItems(items);
            const statusLabel = cleanStatus === 'in_stock' ? 'Có sẵn' : 'Pre-order';
            this.showToast(`Đã đổi sang <b>Chữ ${cleanLetter}</b> (${statusLabel})!`);
        },

        updateQuantity(index, newQty) {
            const items = this.getItems();
            if (index < 0 || index >= items.length) return;
            if (newQty <= 0) {
                items.splice(index, 1);
                this.showToast('Đã xóa thiết kế khỏi túi đồ.', 'info');
            } else {
                items[index].quantity = Math.min(newQty, 99);
            }
            this.saveItems(items);
        },

        removeItem(index) {
            const items = this.getItems();
            if (index < 0 || index >= items.length) return;
            const removed = items.splice(index, 1);
            this.saveItems(items);
            if (removed[0]) {
                this.showToast(`Đã xóa ${removed[0].name} khỏi túi đồ.`, 'info');
            }
        },

        clearCart() {
            this.saveItems([]);
        },

        getSubtotal() {
            const items = this.getItems();
            return items.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
        },

        getTotalCount() {
            const items = this.getItems();
            return items.reduce((sum, item) => sum + Number(item.quantity), 0);
        },

        // Đặc quyền VIP Kitten Charm: Mua từ 2 sản phẩm bất kỳ -> tự động giảm 10% sản phẩm có giá thấp nhất
        getVipComboPromo() {
            const items = this.getItems();
            const units = [];
            items.forEach((item, itemIdx) => {
                const qty = parseInt(item.quantity, 10) || 0;
                const price = Number(item.price) || 0;
                for (let q = 0; q < qty; q++) {
                    units.push({
                        itemIndex: itemIdx,
                        id: item.id,
                        name: item.name,
                        flavor: item.flavor || '',
                        price,
                        image: item.image || ''
                    });
                }
            });

            const totalCount = units.length;
            if (totalCount < 2) {
                return {
                    eligible: false,
                    totalCount,
                    totalDonuts: totalCount,
                    totalCakes: totalCount,
                    neededForNext: Math.max(0, 2 - totalCount),
                    freeCount: 0,
                    discountAmount: 0,
                    freeItems: []
                };
            }

            units.sort((a, b) => a.price - b.price);
            const lowest = units[0];
            const discountAmount = Math.round((lowest.price * 0.1) / 1000) * 1000;

            return {
                eligible: true,
                totalCount,
                totalDonuts: totalCount,
                totalCakes: totalCount,
                neededForNext: 0,
                freeCount: 1,
                discountAmount,
                freeItems: [lowest]
            };
        },

        // Alias tương thích với các trang cũ
        getPromoBuy5Get1() {
            return this.getVipComboPromo();
        },

        notifyUpdate() {
            const items = this.getItems();
            window.dispatchEvent(new CustomEvent('cart:updated', { detail: { items, count: this.getTotalCount(), subtotal: this.getSubtotal() } }));
            this.updateBadge();
            this.renderDrawer();
        },

        updateBadge() {
            const count = this.getTotalCount();
            document.querySelectorAll('.cart-count-badge').forEach(badge => {
                badge.textContent = count;
                badge.style.display = count > 0 ? 'inline-flex' : 'none';
            });
        },

        openDrawer() {
            const drawer = document.getElementById('miniCartDrawer');
            const backdrop = document.getElementById('miniCartBackdrop');
            if (drawer) drawer.classList.add('active');
            if (backdrop) backdrop.classList.add('active');
            this.renderDrawer();
        },

        closeDrawer() {
            const drawer = document.getElementById('miniCartDrawer');
            const backdrop = document.getElementById('miniCartBackdrop');
            if (drawer) drawer.classList.remove('active');
            if (backdrop) backdrop.classList.remove('active');
        },

        renderDrawer() {
            const listEl = document.getElementById('miniCartList');
            const subtotalEl = document.getElementById('miniCartSubtotal');
            const emptyEl = document.getElementById('miniCartEmpty');
            const contentEl = document.getElementById('miniCartContentWrap');
            const promoNoticeEl = document.getElementById('miniCartPromoNotice');

            if (!listEl) return;

            const items = this.getItems();
            const subtotal = this.getSubtotal();
            const promo = this.getVipComboPromo();

            if (items.length === 0) {
                if (emptyEl) emptyEl.style.display = 'flex';
                if (contentEl) contentEl.style.display = 'none';
                if (subtotalEl) subtotalEl.textContent = formatVNCurrency(0);
                return;
            }

            if (emptyEl) emptyEl.style.display = 'none';
            if (contentEl) {
                contentEl.style.display = 'flex';
                contentEl.style.flexDirection = 'column';
            }

            if (subtotalEl) {
                if (promo.discountAmount > 0) {
                    const finalSub = Math.max(0, subtotal - promo.discountAmount);
                    subtotalEl.innerHTML = `
                        <span style="color:var(--accent-color); font-weight:800;">${formatVNCurrency(finalSub)}</span>
                        <del style="font-size:0.85rem; color:#6b535f; margin-left:6px; font-weight:normal;">${formatVNCurrency(subtotal)}</del>
                    `;
                } else {
                    subtotalEl.textContent = formatVNCurrency(subtotal);
                }
            }

            const isEn = window.KittenI18n?.getLang() === 'en';
            if (promoNoticeEl) {
                if (promo.eligible) {
                    const targetName = promo.freeItems[0]?.name || '';
                    promoNoticeEl.innerHTML = isEn
                        ? `👑 <b>VIP -10% Applied:</b> Save <b>${formatVNCurrency(promo.discountAmount)}</b> on <b>${targetName}</b>!`
                        : `👑 <b>Đặc quyền VIP -10%:</b> Đã giảm <b>${formatVNCurrency(promo.discountAmount)}</b> cho <b>${targetName}</b>!`;
                    promoNoticeEl.className = 'mini-cart-promo success';
                    promoNoticeEl.style.display = 'block';
                } else {
                    promoNoticeEl.innerHTML = isEn
                        ? `💎 Add <b>${promo.neededForNext} more piece</b> to get <b>10% OFF</b> the lowest-priced item!`
                        : `💎 Chọn thêm <b>${promo.neededForNext} thiết kế nữa</b> để được <b>GIẢM 10%</b> món có giá thấp nhất!`;
                    promoNoticeEl.className = 'mini-cart-promo info';
                    promoNoticeEl.style.display = 'block';
                }
            }

            const discountedIdxSet = new Set(promo.freeItems.map(f => f.itemIndex));
            listEl.innerHTML = '';
            items.forEach((item, index) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'mini-cart-item';
                const prodName = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProductName(item.name) : item.name;
                const flavorName = item.flavor || (isEn ? 'Standard Edition' : 'Phiên bản chuẩn');
                const addons = this.normalizeAddons(item.toppings || item.addons || []);
                const vipTag = discountedIdxSet.has(index)
                    ? `<div style="font-size:0.74rem; color:#0f9d58; font-weight:700; margin-bottom:3px;"><i class="fas fa-crown"></i> ${isEn ? 'VIP -10% applied' : 'Áp dụng VIP -10%'}</div>`
                    : '';

                const itemLetter = String(item.letter || 'A').toUpperCase();
                const isPreItem = item.letterStatus ? item.letterStatus === 'pre_order' : !!item.isPreOrder;
                const letterPill = `<span class="mini-cart-letter-pill ${isPreItem ? 'pre-order' : 'in-stock'}">${isEn ? 'Letter' : 'Chữ'} ${itemLetter} • ${isPreItem ? (isEn ? 'Pre-order 10–15d' : 'Pre-order 10–15 ngày') : (isEn ? 'In Stock' : 'Có sẵn')}</span>`;

                itemDiv.innerHTML = `
                    <img src="${item.image}" alt="${prodName}" class="mini-cart-item-img">
                    <div class="mini-cart-item-detail">
                        <div class="mini-cart-item-title">${prodName}</div>
                        <div class="mini-cart-item-flavor"><i class="fas fa-gem" style="color:#c8a055;"></i> ${flavorName} ${letterPill}</div>
                        ${addons.length > 0 ? `<div class="mini-cart-item-toppings" style="font-size:0.75rem; color:#6b535f; margin-bottom:4px;"><i class="fas fa-gift" style="color:#c9a24b;"></i> + ${addons.map(a => a.name).join(', ')}</div>` : ''}
                        ${vipTag}
                        <div class="mini-cart-item-meta">
                            <span class="mini-cart-item-price">${formatVNCurrency(item.price)}</span>
                            <div class="mini-cart-qty-ctrl">
                                <button type="button" class="btn-qty-minus" data-index="${index}"><i class="fas fa-minus"></i></button>
                                <span class="qty-display">${item.quantity}</span>
                                <button type="button" class="btn-qty-plus" data-index="${index}"><i class="fas fa-plus"></i></button>
                            </div>
                        </div>
                    </div>
                    <button type="button" class="mini-cart-btn-remove" data-index="${index}" title="${isEn ? 'Remove' : 'Xóa sản phẩm'}">&times;</button>
                `;
                listEl.appendChild(itemDiv);
            });
        },

        showToast(message, type = 'success') {
            let container = document.getElementById('kittenToastContainer');
            if (!container) {
                container = document.createElement('div');
                container.id = 'kittenToastContainer';
                container.className = 'kitten-toast-container';
                document.body.appendChild(container);
            }
            const toast = document.createElement('div');
            toast.className = `kitten-toast ${type}`;
            const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
            toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
            container.appendChild(toast);
            setTimeout(() => toast.classList.add('show'), 10);
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }, 3500);
        },

        initUI() {
            this.updateBadge();
            document.addEventListener('click', (e) => {
                const openBtn = e.target.closest('#openMiniCartBtn, .btn-trigger-mini-cart');
                if (openBtn) {
                    e.preventDefault();
                    this.openDrawer();
                    return;
                }
                const closeBtn = e.target.closest('#closeMiniCartBtn, #miniCartBackdrop, .btn-continue-shopping');
                if (closeBtn) {
                    e.preventDefault();
                    this.closeDrawer();
                    return;
                }
                const minusBtn = e.target.closest('.btn-qty-minus');
                if (minusBtn) {
                    const idx = parseInt(minusBtn.getAttribute('data-index'), 10);
                    this.updateQuantity(idx, (this.getItems()[idx]?.quantity || 1) - 1);
                    return;
                }
                const plusBtn = e.target.closest('.btn-qty-plus');
                if (plusBtn) {
                    const idx = parseInt(plusBtn.getAttribute('data-index'), 10);
                    this.updateQuantity(idx, (this.getItems()[idx]?.quantity || 1) + 1);
                    return;
                }
                const removeBtn = e.target.closest('.mini-cart-btn-remove');
                if (removeBtn) {
                    const idx = parseInt(removeBtn.getAttribute('data-index'), 10);
                    this.removeItem(idx);
                }
            });

            window.addEventListener('storage', (e) => {
                if (e.key === CART_STORAGE_KEY) this.notifyUpdate();
            });
            window.addEventListener('languageChanged', () => this.renderDrawer());
        }
    };

    function formatVNCurrency(val) {
        if (window.KittenI18n && window.KittenI18n.formatMoney) {
            return window.KittenI18n.formatMoney(val);
        }
        if (isNaN(val)) return '0đ';
        return Number(val).toLocaleString('vi-VN') + 'đ';
    }

    window.KittenCart = MaisonCart;
    window.MaisonCart = MaisonCart;
    window.formatVNCurrency = formatVNCurrency;

    document.addEventListener('DOMContentLoaded', () => MaisonCart.initUI());
})(window);
