// Kitten Charm - Order Tracking Controller
document.addEventListener('DOMContentLoaded', () => {
    initTracking();
    updateCartBadge();
});

function formatCurrency(amount) {
    if (isNaN(amount)) return '0đ';
    if (window.KittenI18n && window.KittenI18n.formatMoney) return window.KittenI18n.formatMoney(amount);
    return Number(amount).toLocaleString('vi-VN') + 'đ';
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

function quickFillTracking(code) {
    const input = document.getElementById('trackingQueryInput');
    if (input) { input.value = code; executeTracking(code); }
}

function initTracking() {
    const form = document.getElementById('trackingForm');
    const input = document.getElementById('trackingQueryInput');
    if (form) form.addEventListener('submit', (e) => { e.preventDefault(); const q = input.value.trim(); if (q) executeTracking(q); });
    const params = new URLSearchParams(window.location.search);
    const q = params.get('query') || params.get('orderId') || params.get('phone');
    if (q) { if (input) input.value = q; executeTracking(q); }
}

async function executeTracking(query) {
    const loading = document.getElementById('trackingLoading');
    const empty = document.getElementById('trackingEmpty');
    const resultContainer = document.getElementById('trackingResultContainer');
    if (loading) loading.style.display = 'block';
    if (empty) empty.style.display = 'none';
    if (resultContainer) resultContainer.style.display = 'none';

    let orders = [];
    try {
        const res = await fetch(`/api/orders/track?query=${encodeURIComponent(query)}&_t=` + Date.now(), { cache: 'no-store' });
        if (res.ok) orders = (await res.json()).orders || [];
    } catch (e) {}

    if (orders.length === 0) {
        try {
            const raw = localStorage.getItem('kittencharm_site_data');
            if (raw) {
                const all = JSON.parse(raw).orders || [];
                const cleanQ = query.trim().toUpperCase();
                const cleanP = query.trim().replace(/[^0-9]/g, '');
                orders = all.filter(o => (o.id || '').toUpperCase() === cleanQ || (cleanP.length >= 7 && (o.phone || '').replace(/[^0-9]/g, '').includes(cleanP)));
            }
        } catch (e) {}
    }

    if (orders.length === 0) {
        try {
            const res = await fetch('data/content.json?_t=' + Date.now(), { cache: 'no-store' });
            if (res.ok) {
                const all = (await res.json()).orders || [];
                const cleanQ = query.trim().toUpperCase();
                const cleanP = query.trim().replace(/[^0-9]/g, '');
                orders = all.filter(o => (o.id || '').toUpperCase() === cleanQ || (cleanP.length >= 7 && (o.phone || '').replace(/[^0-9]/g, '').includes(cleanP)));
            }
        } catch (e) {}
    }

    if (loading) loading.style.display = 'none';
    if (orders.length === 0) { if (empty) empty.style.display = 'block'; return; }
    if (resultContainer) { resultContainer.style.display = 'block'; renderTrackingOrders(orders, resultContainer); }
}

function getStatusDetails(status) {
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';
    switch (status) {
        case 'pending': return { stepIndex: 1, text: isEn ? 'Order Confirmed' : 'Đã Tiếp Nhận Đơn', badgeClass: 'baking-now' };
        case 'crafting':
        case 'preparing':
        case 'baking': return { stepIndex: 2, text: isEn ? 'Inspecting & Velvet Boxing' : 'Kiểm Định & Đóng Hộp Nhung', badgeClass: 'baking-now' };
        case 'delivering': return { stepIndex: 3, text: isEn ? 'Out for Delivery' : 'Shipper Đang Giao Tới Bạn', badgeClass: 'baking-now' };
        case 'completed': return { stepIndex: 4, text: isEn ? 'Delivered' : 'Giao Hàng Thành Công', badgeClass: '' };
        case 'cancelled': return { stepIndex: 0, text: isEn ? 'Cancelled' : 'Đã Hủy Đơn Hàng', badgeClass: 'out-of-stock' };
        default: return { stepIndex: 1, text: isEn ? 'Pending' : 'Chờ Xác Nhận', badgeClass: '' };
    }
}

function renderTrackingOrders(orders, container) {
    window._lastTrackingOrders = orders;
    window._lastTrackingContainer = container;
    container.innerHTML = '';
    const isEn = window.KittenI18n && window.KittenI18n.getLang() === 'en';

    orders.forEach(order => {
        const card = document.createElement('div');
        card.className = 'timeline-card';
        const statusInfo = getStatusDetails(order.status || 'pending');
        const formattedDate = order.createdAt ? new Date(order.createdAt).toLocaleString(isEn ? 'en-US' : 'vi-VN') : '';
        const s1 = statusInfo.stepIndex >= 1 ? (statusInfo.stepIndex === 1 ? 'active' : 'completed') : '';
        const s2 = statusInfo.stepIndex >= 2 ? (statusInfo.stepIndex === 2 ? 'active' : 'completed') : '';
        const s3 = statusInfo.stepIndex >= 3 ? (statusInfo.stepIndex === 3 ? 'active' : 'completed') : '';
        const s4 = statusInfo.stepIndex >= 4 ? 'completed active' : '';

        let itemsHtml = '';
        (order.items || []).forEach(it => {
            itemsHtml += `
                <tr>
                    <td style="padding:10px; display:flex; align-items:center; gap:10px;">
                        <img src="${it.image || '/tai-nguyen/products/coquette-1.webp'}" alt="${it.name}" style="width:48px; height:48px; object-fit:cover; border-radius:8px; border:1px solid #f4bfd8;">
                        <div>
                            <strong style="display:block; font-size:0.92rem; color:#23141c;">${it.name}</strong>
                            <span style="font-size:0.8rem; color:#6b535f;">${it.flavor || 'Vàng Hồng 18K'}</span>
                        </div>
                    </td>
                    <td style="padding:10px; text-align:center; font-weight:700;">${it.quantity}</td>
                    <td style="padding:10px; text-align:right; font-weight:700; color:var(--accent-color);">${formatCurrency(it.price * it.quantity)}</td>
                </tr>
            `;
        });

        const paymentText = order.paymentMethod === 'banking'
            ? (isEn ? 'VietQR Bank Transfer' : 'VietQR Chuyển khoản')
            : (order.paymentMethod === 'paypal' ? 'PayPal (emmeoVN)' : (isEn ? 'Cash on Delivery (COD)' : 'Tiền mặt khi nhận hàng (COD)'));

        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; border-bottom:1px solid #f4bfd8; padding-bottom:14px; margin-bottom:20px;">
                <div>
                    <span style="font-size:0.85rem; color:#6b535f;">${isEn ? 'Order ID:' : 'Mã đơn hàng:'}</span>
                    <h3 style="font-size:1.4rem; color:#c2186e; margin:2px 0 0 0;">#${order.id}</h3>
                    <span style="font-size:0.8rem; color:#8b727e;"><i class="fas fa-clock"></i> ${formattedDate}</span>
                </div>
                <div style="text-align:right;">
                    <span class="stock-pill ${statusInfo.badgeClass}" style="font-size:0.9rem; padding:6px 14px;"><i class="fas fa-dot-circle"></i> ${statusInfo.text}</span>
                    <div style="font-size:0.85rem; color:#6b535f; margin-top:4px;">${isEn ? 'Payment:' : 'Thanh toán:'} <strong>${paymentText}</strong></div>
                </div>
            </div>

            ${order.status !== 'cancelled' ? `
            <div class="order-status-steps">
                <div class="step-item ${s1}"><div class="step-circle"><i class="fas fa-receipt"></i></div><span class="step-label">${isEn ? 'Confirmed' : 'Tiếp nhận đơn'}</span></div>
                <div class="step-item ${s2}"><div class="step-circle"><i class="fas fa-gem"></i></div><span class="step-label">${isEn ? 'Velvet Boxing' : 'Kiểm định & Đóng hộp'}</span></div>
                <div class="step-item ${s3}"><div class="step-circle"><i class="fas fa-shipping-fast"></i></div><span class="step-label">${isEn ? 'Out for Delivery' : 'Đang giao hàng'}</span></div>
                <div class="step-item ${s4}"><div class="step-circle"><i class="fas fa-check-circle"></i></div><span class="step-label">${isEn ? 'Delivered' : 'Giao thành công'}</span></div>
            </div>` : `<div style="background:#fee2e2; border:1px solid #fca5a5; color:#b91c1c; padding:12px 18px; border-radius:12px; margin-bottom:20px; font-weight:700;"><i class="fas fa-exclamation-triangle"></i> ${isEn ? 'Order cancelled.' : 'Đơn hàng này đã bị hủy.'}</div>`}

            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:18px; background:#fff4f8; padding:18px; border-radius:14px; margin-bottom:22px; border:1px solid #f4bfd8;">
                <div>
                    <h4 style="font-size:0.95rem; color:#23141c; margin-bottom:8px;"><i class="fas fa-user" style="color:#c9a24b;"></i> ${isEn ? 'Customer Details' : 'Thông Tin Khách Hàng'}</h4>
                    <p style="margin:0 0 4px 0; font-size:0.9rem;">${isEn ? 'Name:' : 'Họ tên:'} <strong>${order.customerName}</strong></p>
                    <p style="margin:0; font-size:0.9rem;">${isEn ? 'Phone:' : 'Số điện thoại:'} <strong>${order.phone}</strong></p>
                </div>
                <div>
                    <h4 style="font-size:0.95rem; color:#23141c; margin-bottom:8px;"><i class="fas fa-map-marker-alt" style="color:#c9a24b;"></i> ${isEn ? 'Delivery Address' : 'Địa Chỉ Giao Hàng'}</h4>
                    <p style="margin:0 0 4px 0; font-size:0.9rem;">${order.address || 'Quận 7'}</p>
                    <p style="margin:0; font-size:0.85rem; color:#6b535f;">${isEn ? 'Notes:' : 'Ghi chú:'} ${order.note || (isEn ? 'None' : 'Không có')}</p>
                </div>
            </div>

            <h4 style="font-size:1.05rem; margin-bottom:12px;"><i class="fas fa-gem" style="color:#c2186e;"></i> ${isEn ? 'Ordered Jewelry' : 'Chi Tiết Trang Sức Đã Đặt'}</h4>
            <div style="overflow-x:auto; margin-bottom:18px;">
                <table style="width:100%; border-collapse:collapse; background:#fff; border:1px solid #f4bfd8; border-radius:10px; overflow:hidden;">
                    <thead><tr style="background:#fdeef5; font-size:0.85rem; color:#6b535f;">
                        <th style="padding:10px; text-align:left;">${isEn ? 'Piece' : 'Sản phẩm'}</th>
                        <th style="padding:10px; text-align:center;">${isEn ? 'Qty' : 'SL'}</th>
                        <th style="padding:10px; text-align:right;">${isEn ? 'Total' : 'Thành tiền'}</th>
                    </tr></thead>
                    <tbody>${itemsHtml}</tbody>
                </table>
            </div>

            <div style="max-width:360px; margin-left:auto; background:#fff9fb; border:1px solid #f4bfd8; border-radius:12px; padding:16px;">
                <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.9rem; color:#6b535f;"><span>${isEn ? 'Subtotal:' : 'Tạm tính:'}</span><strong>${formatCurrency(order.subtotal || 0)}</strong></div>
                <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.9rem; color:#6b535f;"><span>${isEn ? 'Shipping:' : 'Phí giao hàng:'}</span><strong>${formatCurrency(order.shippingFee || 0)}</strong></div>
                ${order.discount ? `<div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.9rem; color:#0f9d58;"><span>${isEn ? 'Discount:' : 'Ưu đãi / Giảm giá:'}</span><strong>-${formatCurrency(order.discount)}</strong></div>` : ''}
                <div style="display:flex; justify-content:space-between; padding-top:10px; border-top:1.5px dashed #c9a24b; font-size:1.15rem; color:#c2186e; font-weight:800;"><span>${isEn ? 'Total:' : 'Tổng thanh toán:'}</span><span>${formatCurrency(order.total || 0)}</span></div>
            </div>

            ${order.paymentMethod === 'banking' && order.status !== 'completed' ? `
            <div class="vietqr-box" style="margin-top:20px;">
                <h4 style="font-size:1rem; color:#23141c; margin-bottom:10px;"><i class="fas fa-qrcode" style="color:#c2186e;"></i> ${isEn ? 'Scan VietQR to Pay' : 'Quét Mã VietQR Thanh Toán'}</h4>
                <img src="https://img.vietqr.io/image/VPB-1821004654-compact2.png?amount=${order.total || 0}&addInfo=${encodeURIComponent(order.id)}&accountName=${encodeURIComponent("NGUYEN NGOC CAM VAN")}" alt="VietQR ${order.id}">
                <div class="vietqr-hint">${isEn ? 'Transfer memo:' : 'Nội dung CK:'} <strong>${order.id}</strong> • <strong>${formatCurrency(order.total || 0)}</strong></div>
            </div>` : ''}

            <div style="margin-top:20px; padding-top:14px; border-top:1px solid #f4bfd8; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                <span style="font-size:0.88rem; color:#6b535f;">${isEn ? 'Need sizing help or delivery changes?' : 'Cần tư vấn size hoặc đổi giờ giao?'}</span>
                <a href="tel:0898575717" class="btn btn-outline" style="padding:8px 18px; font-size:0.9rem;"><i class="fas fa-phone-alt"></i> Hotline: 0898575717</a>
            </div>
        `;
        container.appendChild(card);
    });
}

window.addEventListener('languageChanged', () => {
    if (window._lastTrackingOrders && window._lastTrackingContainer) {
        renderTrackingOrders(window._lastTrackingOrders, window._lastTrackingContainer);
    }
});
