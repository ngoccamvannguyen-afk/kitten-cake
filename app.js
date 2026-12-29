// Kitten Charm - Frontend Dynamic Engine
let currentSiteContent = null;

document.addEventListener('DOMContentLoaded', () => {
    initSite();
});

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

function setImgSrcIfChanged(img, newSrc) {
    if (!img || !newSrc) return;
    const normalized = normImg(newSrc);
    try {
        const curUrl = new URL(img.getAttribute('src') || '', window.location.origin);
        const nextUrl = new URL(normalized, window.location.origin);
        if (curUrl.pathname === nextUrl.pathname) return;
    } catch (e) {}
    img.src = normalized;
}

function formatCurrency(amount) {
    if (isNaN(amount)) return '0đ';
    return Number(amount).toLocaleString('vi-VN') + 'đ';
}

async function initSite() {
    let content = null;
    let localContent = null;
    let localTime = 0;

    try {
        const raw = localStorage.getItem('kittencharm_site_data');
        if (raw) {
            localContent = JSON.parse(raw);
            localTime = Number(localStorage.getItem('kittencharm_site_data_time')) || Number(localContent?.updatedAt) || 0;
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
            const apiData = json.data;
            const apiTime = Number(apiData?.updatedAt || json.updatedAt) || 0;
            content = (localContent && localTime > apiTime) ? localContent : apiData;
        }
    } catch (e) {}

    if (!content && localContent) content = localContent;

    if (!content) {
        try {
            const resLocal = await fetch('/data/content.json');
            if (resLocal.ok) content = await resLocal.json();
        } catch (e) {}
    }

    if (content) {
        currentSiteContent = content;
        window.__KC_SITE_CONTENT__ = content;
        applyContentToDOM(content);
        setupQuickOrderModal(content);
    }

    window.addEventListener('storage', (e) => {
        if (e.key === 'kittencharm_site_data' && e.newValue) {
            try {
                const updated = JSON.parse(e.newValue);
                currentSiteContent = updated;
                applyContentToDOM(updated);
                setupQuickOrderModal(updated);
            } catch (err) {}
        }
    });

    window.addEventListener('siteContentUpdated', (e) => {
        if (e.detail) {
            currentSiteContent = e.detail;
            applyContentToDOM(e.detail);
            setupQuickOrderModal(e.detail);
        }
    });

    setupQuickCartListener();
}

function applyContentToDOM(data) {
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';

    if (data.general) {
        const g = data.general;
        document.title = isEn ? 'Kitten Charm - Heiress-Inspired Jewelry & Chic Accessories' : (g.siteTitle || 'Kitten Charm');

        document.querySelectorAll('.logo img').forEach(img => {
            if (g.logo) setImgSrcIfChanged(img, g.logo);
        });
        const headerBrand = document.querySelector('.header .logo span');
        if (headerBrand && g.brandName) headerBrand.textContent = g.brandName;
        const footerBrand = document.querySelector('.footer-brand .logo span');
        if (footerBrand && g.brandName) footerBrand.textContent = g.brandName;

        const footerTagline = document.querySelector('.footer-brand p');
        if (footerTagline) {
            footerTagline.textContent = isEn
                ? 'S925 sterling silver, 18K rose gold plating, and luminous pearls crafted for modern heiresses.'
                : (g.brandTagline || footerTagline.textContent);
        }

        if (g.socialLinks) {
            const fbLink = document.querySelector('.social-links a:nth-child(1)');
            const instaLink = document.querySelector('.social-links a:nth-child(2)');
            const tiktokLink = document.querySelector('.social-links a:nth-child(3)');
            if (fbLink && g.socialLinks.facebook) fbLink.href = g.socialLinks.facebook;
            if (instaLink && g.socialLinks.instagram) instaLink.href = g.socialLinks.instagram;
            if (tiktokLink && g.socialLinks.tiktok) tiktokLink.href = g.socialLinks.tiktok;
        }

        const contactList = document.querySelectorAll('.footer-links')[0];
        if (contactList) {
            const items = contactList.querySelectorAll('li');
            const addrVal = isEn ? 'District 7, Ho Chi Minh City, Vietnam' : (g.address || 'Quận 7, TP. Hồ Chí Minh');
            if (items[0]) items[0].innerHTML = `<i class="fas fa-map-marker-alt"></i> ${addrVal}`;
            if (items[1] && g.hotline) items[1].innerHTML = `<i class="fas fa-phone-alt"></i> Hotline: <a href="tel:${g.hotline}" style="color:inherit; text-decoration:none;">${g.hotline}</a>`;
            if (items[2] && g.email) items[2].innerHTML = `<i class="fas fa-envelope"></i> Email: <a href="mailto:${g.email}" style="color:inherit; text-decoration:none;">${g.email}</a>`;
        }

        const hoursList = document.querySelectorAll('.footer-links')[1];
        if (hoursList) {
            const items = hoursList.querySelectorAll('li');
            if (items[0]) items[0].textContent = isEn ? 'Mon - Fri: 09:00 AM - 09:30 PM' : (g.openingHours?.weekdays || 'Thứ 2 - Thứ 6: 09:00 - 21:30');
            if (items[1]) items[1].textContent = isEn ? 'Sat - Sun: 09:00 AM - 10:00 PM' : (g.openingHours?.weekends || 'Thứ 7 - CN: 09:00 - 22:00');
        }

        const copyrightP = document.querySelector('.footer-bottom p');
        if (copyrightP) {
            copyrightP.innerHTML = isEn ? '&copy; 2026 Kitten Charm. Heiress-Inspired Jewelry & Chic Accessories.' : (g.copyright || '&copy; 2026 Kitten Charm.');
        }
    }

    if (data.hero) {
        const h = data.hero;
        const heroTitle = document.querySelector('.hero-text h1');
        if (heroTitle) {
            heroTitle.innerHTML = isEn
                ? `Heiress Energy <br><span class="highlight">Unapologetically Radiant</span>`
                : `${h.titlePart1 || 'Khí Chất Tiểu Thư'} <br><span class="highlight">${h.titleHighlight || 'Tỏa Sáng Kiêu Kỳ'}</span>`;
        }
        const heroDesc = document.querySelector('.hero-text p');
        if (heroDesc) {
            heroDesc.innerHTML = isEn
                ? `Discover real gold-plated initial charm necklaces, natural mother-of-pearl, and pink crystals at <strong>Kitten Charm</strong> — sweet, sparkling Coquette pieces made for you.`
                : h.description;
        }
        const heroBadge = document.querySelector('.floating-badge');
        if (heroBadge) {
            heroBadge.innerHTML = `<i class="fas fa-ribbon"></i> ${isEn ? 'Kitten Charm • Coquette Edit' : (h.badgeText || 'Kitten Charm • Coquette Edit')}`;
        }
        const heroImg = document.querySelector('.hero-image img');
        if (heroImg && h.image) setImgSrcIfChanged(heroImg, h.image);
        const btnPrimary = document.querySelector('.hero-buttons .btn-primary');
        if (btnPrimary) {
            btnPrimary.innerHTML = `<i class="fas fa-gem"></i> <span>${isEn ? 'Shop the Collection' : (h.btnPrimaryText || 'Khám Phá Bộ Sưu Tập')}</span>`;
            if (h.btnPrimaryLink) btnPrimary.href = h.btnPrimaryLink;
        }
        const btnOutline = document.querySelector('.hero-buttons .btn-outline');
        if (btnOutline) {
            btnOutline.textContent = isEn ? 'Visit District 7 Boutique' : (h.btnOutlineText || 'Ghé Boutique Quận 7');
            if (h.btnOutlineLink) btnOutline.href = h.btnOutlineLink;
        }
    }

    if (data.brandStrip) {
        const strip = document.querySelector('.brand-strip');
        if (strip) {
            strip.style.display = data.brandStrip.enabled === false ? 'none' : 'block';
            const img = strip.querySelector('img');
            if (img && data.brandStrip.image) setImgSrcIfChanged(img, data.brandStrip.image);
        }
    }

    if (data.menu) {
        const m = data.menu;
        const menuTitle = document.querySelector('#menu .section-title h2');
        if (menuTitle) {
            menuTitle.innerHTML = isEn
                ? `Signature <span class="highlight">Edit</span>`
                : `${m.sectionTitlePart1 || 'Bộ Sưu Tập'} <span class="highlight">${m.sectionTitleHighlight || 'Signature'}</span>`;
        }
        const menuDesc = document.querySelector('#menu .section-title p');
        if (menuDesc) {
            menuDesc.textContent = isEn
                ? 'All 5 designs are open for Pre-order (10–15 days). Pick Gold or Silver and your favorite A–Z initial charm!'
                : (m.sectionDescription || menuDesc.textContent);
        }

        const menuGrid = document.querySelector('.menu-grid');
        if (menuGrid && Array.isArray(m.items) && m.items.length > 0) {
            const activeItems = m.items.filter(rawItem => rawItem.status !== 'inactive').slice(0, 6);
            const curLang = isEn ? 'en' : 'vi';
            const sig = activeItems.map(i => `${i.id}:${i.price}`).join('|');
            if (menuGrid.getAttribute('data-lang') === curLang && menuGrid.getAttribute('data-sig') === sig && menuGrid.children.length === activeItems.length) {
                // Keep pre-rendered DOM intact to prevent CLS
            } else {
                menuGrid.setAttribute('data-lang', curLang);
                menuGrid.setAttribute('data-sig', sig);
                menuGrid.innerHTML = '';
                activeItems.forEach(rawItem => {
                    const item = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedProduct(rawItem) : rawItem;
                    const isPreOrder = rawItem.stockStatus === 'pre_order' || rawItem.inStock === 'pre_order' || rawItem.isPreOrder === true;
                    const isOutOfStock = rawItem.inStock === false || rawItem.stockStatus === 'out_of_stock';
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
                            <div class="card-meta-badges">
                                <span class="item-tag">${item.tag || (isEn ? '💎 Jewelry' : '💎 Trang Sức')}</span>
                                ${isPreOrder ? `<span class="stock-pill pre-order"><i class="fas fa-calendar-alt"></i> <span>${isEn ? 'Pre-order 10–15d' : 'Pre-order 10–15 ngày'}</span></span>` : (isOutOfStock ? `<span class="stock-pill out-of-stock"><i class="fas fa-times-circle"></i> <span>${isEn ? 'Sold Out' : 'Tạm hết'}</span></span>` : '')}
                            </div>
                            <h3><a href="/san-pham/${rawItem.slug || rawItem.id}" style="color:inherit; text-decoration:none;">${item.name}</a></h3>
                            <p>${item.description || ''}</p>
                            <div class="menu-card-bottom">
                                <div class="menu-price-row">
                                    <div class="menu-price">${window.KittenI18n ? window.KittenI18n.formatMoney(item.price) : formatCurrency(item.price)}</div>
                                    <span class="menu-price-subtext">${item.unitSubtext || (isEn ? 'S925 • 18K' : 'Bạc S925 • 18K')}</span>
                                </div>
                                <div class="menu-card-actions">
                                    <a href="/san-pham/${rawItem.slug || rawItem.id}" class="menu-order-btn btn-view-detail" aria-label="${isEn ? 'View details' : 'Xem chi tiết'} ${item.name.replace(/"/g, '&quot;')}">
                                        <i class="fas fa-eye"></i> <span>${isEn ? 'Details' : 'Chi tiết'}</span>
                                    </a>
                                    ${isOutOfStock ? `<button type="button" class="menu-order-btn btn-quick-add-cart disabled" disabled style="opacity:0.6;"><i class="fas fa-ban"></i> <span>${isEn ? 'Sold Out' : 'Tạm hết'}</span></button>`
                                    : `<button type="button" class="menu-order-btn btn-quick-add-cart" data-item-id="${rawItem.id}"><i class="fas ${isPreOrder ? 'fa-calendar-plus' : 'fa-shopping-bag'}"></i> <span>${isPreOrder ? (isEn ? 'Pre-order' : 'Đặt trước') : (isEn ? 'Add to Bag' : 'Thêm giỏ')}</span></button>`}
                                </div>
                            </div>
                        </div>
                    `;
                    menuGrid.appendChild(card);
                });
            }
        }
    }

    if (data.promoBanner) {
        const p = data.promoBanner;
        const banner = document.querySelector('.donut-highlight-banner');
        if (banner) {
            banner.style.display = p.enabled === false ? 'none' : 'flex';
            const img = banner.querySelector('.donut-highlight-img img');
            if (img && p.image) setImgSrcIfChanged(img, p.image);
            const title = banner.querySelector('.donut-highlight-text h3');
            if (title) title.textContent = isEn ? '✨ VIP Heiress Privilege — Buy 2+, Get 10% Off' : p.title;
            const desc = banner.querySelector('.donut-highlight-text p');
            if (desc) {
                desc.innerHTML = isEn
                    ? 'Pick any <strong>2 pieces</strong> to automatically enjoy <strong>10% off the lowest-priced item</strong>. Arrives in a blush velvet gift box with free District 7 delivery from 500K!'
                    : p.description;
            }
            const btn = banner.querySelector('.donut-highlight-action a');
            if (btn) {
                btn.innerHTML = `<i class="fas fa-crown"></i> <span>${isEn ? 'Shop the Collection' : (p.btnText || 'Sắm Ngay Bộ Sưu Tập')}</span>`;
                if (p.btnLink) btn.href = p.btnLink;
            }
        }
    }

    if (data.gallery) {
        const g = data.gallery;
        const galTitle = document.querySelector('#gallery .section-title h2');
        if (galTitle) {
            galTitle.innerHTML = isEn ? 'Radiant <span class="highlight">Lookbook</span>' : `${g.sectionTitlePart1 || 'Lookbook'} <span class="highlight">${g.sectionTitleHighlight || 'Kiêu Kỳ'}</span>`;
        }
        const galDesc = document.querySelector('#gallery .section-title p');
        if (galDesc) {
            galDesc.textContent = isEn ? 'Glamorous Pink Mean Girl & Old Money Chic moments at Kitten Charm.' : (g.sectionDescription || galDesc.textContent);
        }
        const galleryGrid = document.querySelector('.gallery-grid');
        if (galleryGrid && Array.isArray(g.items) && g.items.length > 0) {
            const gSig = g.items.map(i => normImg(i.image)).join('|');
            if (galleryGrid.getAttribute('data-sig') === gSig && galleryGrid.children.length === g.items.length) {
                // Keep pre-rendered gallery DOM intact to avoid CLS
            } else {
                galleryGrid.setAttribute('data-sig', gSig);
                galleryGrid.innerHTML = '';
                g.items.forEach(item => {
                    const imgNorm = normImg(item.image);
                    const img400 = toVariantImg(imgNorm, 400);
                    const srcsetAttr = img400 !== imgNorm ? `srcset="${img400} 400w, ${imgNorm} 720w" sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 360px"` : '';
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'gallery-item';
                    itemDiv.innerHTML = `
                        <img src="${imgNorm}" ${srcsetAttr} alt="${item.overlay || 'Kitten Charm Lookbook'}" width="720" height="720" loading="lazy" decoding="async">
                        <div class="gallery-overlay">${item.overlay || 'Kitten Charm'}</div>
                    `;
                    galleryGrid.appendChild(itemDiv);
                });
            }
        }
    }

    if (data.about) {
        const a = data.about;
        const aboutTitle = document.querySelector('.about-text h2');
        if (aboutTitle) {
            aboutTitle.innerHTML = isEn ? 'About <span class="highlight">Kitten Charm</span>' : `${a.sectionTitlePart1 || 'Về'} <span class="highlight">${a.sectionTitleHighlight || 'Kitten Charm'}</span>`;
        }
        const aboutPs = document.querySelectorAll('.about-text > p');
        if (aboutPs[0]) {
            aboutPs[0].innerHTML = isEn
                ? 'Born for confident women who know their worth, Kitten Charm blends soft blush femininity with crisp Old Money sophistication.'
                : a.paragraph1;
        }
        if (aboutPs[1]) {
            aboutPs[1].innerHTML = isEn
                ? 'Every layered pearl necklace, blush gemstone ring, and crystal drop earring arrives nestled inside our signature pink velvet box.'
                : a.paragraph2;
        }
        const aboutImg = document.querySelector('.about-image img');
        if (aboutImg && a.image) setImgSrcIfChanged(aboutImg, a.image);
        const featList = document.querySelector('.about-features');
        if (featList) {
            featList.innerHTML = '';
            const icons = ['fa-gem', 'fa-star', 'fa-gift', 'fa-shield-alt'];
            const feats = isEn ? [
                'S925 sterling silver & durable 18K rose gold plating',
                'High-clarity CZ crystals & selected lustrous pearls',
                'Blush velvet gift packaging with wax-sealed cards',
                'Express District 7 courier & lifetime polishing warranty'
            ] : (a.features || []);
            feats.forEach((feat, idx) => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas ${icons[idx % icons.length]}"></i> ${feat}`;
                featList.appendChild(li);
            });
        }
    }

    if (data.articles) {
        const blogCards = document.querySelectorAll('.blog-grid .blog-card');
        if (blogCards.length > 0) {
            data.articles.slice(0, 3).forEach((art, idx) => {
                const card = blogCards[idx];
                if (!card) return;
                const tArt = isEn && window.KittenI18n ? window.KittenI18n.getTranslatedArticle(art) : art;
                const postUrl = `/blog/${encodeURIComponent(art.slug || art.id)}`;
                card.querySelectorAll('a').forEach(a => a.setAttribute('href', postUrl));
                const coverImg = card.querySelector('.blog-card-img img');
                if (coverImg && art.coverImage) setImgSrcIfChanged(coverImg, art.coverImage);
                const catBadge = card.querySelector('.blog-card-category');
                if (catBadge) catBadge.textContent = tArt.categoryName || 'It-Girl';
                const titleLink = card.querySelector('.blog-card-title a');
                if (titleLink) titleLink.textContent = tArt.title;
                const excerptP = card.querySelector('.blog-card-excerpt');
                if (excerptP) excerptP.textContent = tArt.excerpt;
                const dateSpan = card.querySelector('.blog-meta span:nth-child(1)');
                if (dateSpan && art.publishDate) dateSpan.innerHTML = `<i class="fas fa-calendar-alt"></i> ${art.publishDate}`;
                const readTimeSpan = card.querySelector('.blog-meta span:nth-child(2)');
                if (readTimeSpan) readTimeSpan.innerHTML = `<i class="fas fa-clock"></i> ${tArt.readTime || '3 phút đọc'}`;
            });
        }
    }

    if (window.KittenI18n && window.KittenI18n.applyTranslations) {
        window.KittenI18n.applyTranslations();
    }
}

window.addEventListener('languageChanged', () => {
    if (currentSiteContent) applyContentToDOM(currentSiteContent);
    if (window.KittenI18n && window.KittenI18n.applyTranslations) window.KittenI18n.applyTranslations();
});

let currentSelectedOrderItem = null;

function setupQuickOrderModal(siteData) {
    const modal = document.getElementById('quickOrderModal');
    if (!modal) return;
    const closeBtn = document.getElementById('btnCloseOrderModal');
    const form = document.getElementById('quickOrderForm');
    const statusMsg = document.getElementById('orderStatusMessage');
    const submitBtn = document.getElementById('btnSubmitOrder');

    function closeModal() {
        modal.style.display = 'none';
        if (form) form.reset();
        const qtyInput = document.getElementById('orderQty');
        if (qtyInput) qtyInput.value = '1';
    }

    if (closeBtn) closeBtn.onclick = closeModal;
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    document.querySelectorAll('.flavor-radio-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.flavor-radio-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const r = pill.querySelector('input[type="radio"]');
            if (r) r.checked = true;
        });
    });

    const payRadios = document.querySelectorAll('input[name="quickPayment"]');
    const quickQrBox = document.getElementById('quickVietqrBox');
    payRadios.forEach(r => {
        r.addEventListener('change', () => {
            document.querySelectorAll('.quick-pay-opt').forEach(opt => {
                opt.style.background = '#fff';
                opt.style.borderColor = '#eee';
            });
            const parent = r.closest('.quick-pay-opt');
            if (parent) {
                parent.style.background = '#fff4f8';
                parent.style.borderColor = '#f4bfd8';
            }
            if (quickQrBox) quickQrBox.style.display = r.value === 'banking' ? 'block' : 'none';
        });
    });

    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();
            const customerName = document.getElementById('orderCustomerName').value.trim();
            const phone = document.getElementById('orderPhone').value.trim();
            const qty = parseInt(document.getElementById('orderQty').value, 10) || 1;
            const note = document.getElementById('orderNote').value.trim();
            const paymentMethod = document.querySelector('input[name="quickPayment"]:checked')?.value || 'cod';
            if (!customerName || !phone) {
                if (statusMsg) {
                    statusMsg.className = 'order-status-msg error';
                    statusMsg.textContent = 'Vui lòng nhập họ tên và số điện thoại!';
                    statusMsg.style.display = 'block';
                }
                return;
            }
            const chosenFlavor = document.querySelector('input[name="quickFlavor"]:checked')?.value || 'Vàng Hồng 18K';
            const unitPrice = currentSelectedOrderItem?.price || 420000;
            const subtotal = unitPrice * qty;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi đơn...';
            const payload = {
                customerName,
                phone,
                note: `${note ? note + ' | ' : ''}Phiên bản: ${chosenFlavor} | SL: ${qty}`,
                paymentMethod,
                subtotal,
                total: subtotal,
                items: [{ name: currentSelectedOrderItem?.name || 'Trang sức Kitten Charm', price: unitPrice, flavor: chosenFlavor, quantity: qty }]
            };
            try {
                const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
                const data = await res.json();
                if (res.ok && data.success) {
                    statusMsg.className = 'order-status-msg success';
                    statusMsg.innerHTML = `<i class="fas fa-check-circle"></i> <b>Đặt hàng thành công!</b> #${data.orderId || ''}`;
                    statusMsg.style.display = 'block';
                    form.reset();
                    setTimeout(closeModal, paymentMethod === 'banking' ? 5000 : 2500);
                } else {
                    throw new Error(data.error || 'Lỗi gửi đơn');
                }
            } catch (err) {
                const localId = 'KC-' + Date.now().toString().slice(-5);
                try {
                    const list = JSON.parse(localStorage.getItem('kittencharm_offline_orders') || '[]');
                    list.unshift({ id: localId, status: 'pending', createdAt: new Date().toISOString(), ...payload });
                    localStorage.setItem('kittencharm_offline_orders', JSON.stringify(list));
                } catch(e2) {}
                statusMsg.className = 'order-status-msg success';
                statusMsg.innerHTML = `<i class="fas fa-check-circle"></i> <b>Đặt hàng thành công!</b> #${localId}`;
                statusMsg.style.display = 'block';
                form.reset();
                setTimeout(closeModal, 3000);
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Gửi đơn đặt hàng';
            }
        };
    }
}

function setupQuickCartListener() {
    document.addEventListener('click', (e) => {
        const quickAddBtn = e.target.closest('.btn-quick-add-cart');
        if (!quickAddBtn) return;
        e.preventDefault();
        const itemId = quickAddBtn.getAttribute('data-item-id');
        const items = currentSiteContent?.menu?.items || [];
        let item = items.find(i => i.id === itemId);
        if (!item) {
            const card = quickAddBtn.closest('.menu-item');
            if (card) {
                const name = card.querySelector('h3')?.textContent?.trim() || 'Trang sức Kitten Charm';
                const priceNum = parseInt((card.querySelector('.menu-price')?.textContent || '420000').replace(/\D/g, ''), 10) || 420000;
                const img = card.querySelector('.menu-img img')?.getAttribute('src') || '/tai-nguyen/products/coquette-1.webp';
                item = { id: itemId || 'prod_1', name, price: priceNum, image: img, flavors: [{ name: 'Vàng Hồng 18K', image: img }] };
            }
        }
        if (item && window.KittenCart) {
            let flavorName = 'Gold';
            let itemImage = item.image || '/tai-nguyen/products/coquette-1.webp';
            let letterInv = null;
            if (item.flavors && item.flavors.length > 0) {
                const f0 = item.flavors[0];
                if (typeof f0 === 'string') flavorName = f0;
                else if (f0 && f0.name) {
                    flavorName = f0.name;
                    if (f0.image) itemImage = f0.image;
                    if (f0.letterInventory) letterInv = f0.letterInventory;
                }
            }
            const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
            const fallbackSt = (item.stockStatus === 'in_stock' || item.inStock === true) ? 'in_stock' : 'pre_order';
            const firstLetter = letterInv ? (alphabet.find(l => letterInv[l] !== 'out_of_stock') || 'A') : 'A';
            const firstStatus = (letterInv && letterInv[firstLetter]) ? letterInv[firstLetter] : fallbackSt;
            window.KittenCart.addItem({
                id: item.id,
                name: item.name,
                price: item.price,
                flavor: flavorName,
                letter: firstLetter,
                letterStatus: firstStatus,
                isPreOrder: firstStatus === 'pre_order',
                toppings: [],
                image: itemImage,
                quantity: 1
            }, true);
        }
    });
}
