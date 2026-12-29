/**
 * Kitten Charm - Floating Concierge Chat Widget
 */
(function () {
    let siteContact = {
        hotline: '0898575717',
        hotlineFormatted: '0898 575 717',
        facebook: 'https://www.facebook.com/kittencharmvn/',
        messenger: 'https://m.me/kittencharmvn',
        zalo: 'https://zalo.me/0898575717',
        logo: '/tai-nguyen/logo-96.webp'
    };

    function applyContact(content) {
        if (!content || !content.general) return;
        const g = content.general;
        if (g.hotline) {
            siteContact.hotline = String(g.hotline).replace(/\s+/g, '');
            siteContact.hotlineFormatted = g.hotline;
            siteContact.zalo = `https://zalo.me/${siteContact.hotline}`;
        }
        if (g.socialLinks?.facebook) {
            siteContact.facebook = g.socialLinks.facebook;
            const idMatch = g.socialLinks.facebook.match(/id=(\d+)/);
            if (idMatch) {
                siteContact.messenger = `https://m.me/${idMatch[1]}`;
            } else {
                const slugMatch = g.socialLinks.facebook.match(/facebook\.com\/([^/?#]+)/i);
                if (slugMatch && slugMatch[1] && slugMatch[1].toLowerCase() !== 'profile.php') {
                    siteContact.messenger = `https://m.me/${slugMatch[1]}`;
                }
            }
        }
        if (g.logo) siteContact.logo = /^(\/|https?:\/\/|data:)/i.test(g.logo) ? g.logo : '/' + g.logo.replace(/^\/+/, '');
        const z = document.getElementById('kcLinkZalo'); if (z) z.href = siteContact.zalo;
        const m = document.getElementById('kcLinkMessenger'); if (m) m.href = siteContact.messenger;
        const p = document.getElementById('kcLinkPhone'); if (p) p.href = `tel:${siteContact.hotline}`;
        const pn = document.getElementById('kcPhoneNum'); if (pn) pn.textContent = siteContact.hotlineFormatted;
        const av = document.getElementById('kcChatAvatar'); if (av) av.src = siteContact.logo;
    }

    function isEnglish() {
        return window.KittenI18n && window.KittenI18n.getLang() === 'en';
    }

    function initChatWidget() {
        if (document.getElementById('kcChatWidgetContainer')) return;
        const isEn = isEnglish();
        const style = document.createElement('style');
        style.id = 'kcChatWidgetStyle';
        style.textContent = `
            .kc-chat-widget-wrapper { position: fixed; bottom: 24px; right: 24px; z-index: 9998; font-family: 'Be Vietnam Pro', sans-serif; }
            .kc-chat-trigger-btn { display: flex; align-items: center; gap: 10px; background: linear-gradient(135deg, #df88a7 0%, #c66a8b 100%); color: #fffdfb; border: 1.5px solid #ead29c; padding: 12px 22px; border-radius: 50px; cursor: pointer; box-shadow: 0 10px 26px rgba(198, 106, 139, 0.34); transition: all 0.25s ease; }
            .kc-chat-trigger-btn:hover { transform: translateY(-3px) scale(1.03); box-shadow: 0 14px 32px rgba(181, 87, 121, 0.4); }
            .kc-chat-icon-wrap { position: relative; font-size: 19px; display: flex; align-items: center; }
            .kc-chat-badge-pulse { position: absolute; top: -2px; right: -4px; width: 9px; height: 9px; background: #4ccf8a; border-radius: 50%; border: 2px solid #fffdfb; }
            .kc-chat-btn-text { font-weight: 700; font-size: 14px; letter-spacing: 0.3px; white-space: nowrap; }
            .kc-chat-popover { position: absolute; bottom: 68px; right: 0; width: 340px; background: #fffdfb; border-radius: 22px; border: 1.5px solid rgba(200,160,85,0.5); box-shadow: 0 20px 50px rgba(201, 118, 149, 0.24); overflow: hidden; display: none; }
            .kc-chat-popover.active { display: block; }
            .kc-chat-header { background: linear-gradient(135deg, #fce7f0 0%, #fff6fa 100%); color: #8c631c; padding: 16px 18px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1.5px solid rgba(200,160,85,0.45); }
            .kc-chat-brand-info { display: flex; align-items: center; gap: 12px; }
            .kc-chat-avatar { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; border: 1.5px solid #c8a055; background: #fffdfb; }
            .kc-chat-brand-title { font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif; font-style: italic; font-size: 19px; font-weight: 700; margin: 0; color: #8c631c; }
            .kc-chat-brand-status { font-size: 12px; color: #7a5c67; display: flex; align-items: center; gap: 5px; margin-top: 2px; }
            .kc-chat-status-dot { width: 7px; height: 7px; background: #3da86e; border-radius: 50%; display: inline-block; }
            .kc-chat-close-btn { background: #fffdfb; border: 1px solid rgba(200,160,85,0.5); color: #8c631c; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; }
            .kc-chat-body { padding: 16px; background: #fff8fa; }
            .kc-chat-bubble-msg { background: #fffdfb; border: 1px solid rgba(200,160,85,0.38); padding: 12px 14px; border-radius: 16px 16px 16px 4px; font-size: 13.5px; color: #523741; line-height: 1.55; margin-bottom: 14px; }
            .kc-chat-options { display: flex; flex-direction: column; gap: 9px; margin-bottom: 12px; }
            .kc-chat-channel-btn { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; border-radius: 12px; text-decoration: none; font-size: 13.5px; font-weight: 600; transition: all 0.2s ease; }
            .kc-chat-channel-btn .left-content { display: flex; align-items: center; gap: 10px; }
            .kc-btn-zalo { background: #f2f7ff; color: #2b6cb0; border: 1px solid #d4e4fb; }
            .kc-btn-fb { background: #fceaf2; color: #a6496b; border: 1px solid #ecc0d2; }
            .kc-btn-phone { background: #f1faf5; color: #2f7d4e; border: 1px solid #cbead7; }
            .kc-chat-quick-input-box { background: #fffdfb; border-radius: 999px; padding: 7px 10px 7px 14px; border: 1px solid rgba(200,160,85,0.48); display: flex; align-items: center; gap: 6px; }
            .kc-chat-input { flex: 1; border: none; outline: none; font-size: 13px; color: #523741; background: transparent; font-family: inherit; }
            .kc-chat-send-btn { background: #c96c8d; color: #fffdfb; border: none; border-radius: 999px; padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer; }
            @media (max-width: 576px) { .kc-chat-popover { width: calc(100vw - 36px); } }
        `;
        document.head.appendChild(style);

        const container = document.createElement('div');
        container.id = 'kcChatWidgetContainer';
        container.className = 'kc-chat-widget-wrapper';
        container.innerHTML = `
            <div class="kc-chat-popover" id="kcChatPopover" aria-hidden="true">
                <div class="kc-chat-header">
                    <div class="kc-chat-brand-info">
                        <img src="${siteContact.logo}" alt="Kitten Charm" class="kc-chat-avatar" id="kcChatAvatar" width="42" height="42">
                        <div>
                            <h4 class="kc-chat-brand-title">Kitten Charm Concierge</h4>
                            <span class="kc-chat-brand-status"><span class="kc-chat-status-dot"></span><span id="kcChatStatusText">${isEn ? 'Online • Personal styling' : 'Trực tuyến • Tư vấn riêng'}</span></span>
                        </div>
                    </div>
                    <button class="kc-chat-close-btn" id="btnCloseChatPopover" aria-label="Close"><i class="fas fa-times"></i></button>
                </div>
                <div class="kc-chat-body">
                    <div class="kc-chat-bubble-msg" id="kcChatWelcomeMsg">
                        ${isEn ? 'Welcome darling! ✨ Need ring sizing help, velvet gift wrapping, or styling advice? Message our concierge anytime.' : 'Chào nàng! ✨ Kitten Charm sẵn sàng tư vấn phối đồ, đo size nhẫn/lắc tay và gói hộp nhung quà tặng riêng. Nàng cần hỗ trợ gì nhé?'}
                    </div>
                    <div class="kc-chat-options">
                        <a href="${siteContact.zalo}" target="_blank" rel="noopener noreferrer" class="kc-chat-channel-btn kc-btn-zalo" id="kcLinkZalo">
                            <span class="left-content"><i class="fas fa-comment-dots"></i><span id="kcTextZalo">${isEn ? 'Chat via Zalo' : 'Chat Zalo (Tư vấn nhanh)'}</span></span>
                            <i class="fas fa-arrow-right" style="font-size:12px;"></i>
                        </a>
                        <a href="${siteContact.messenger}" target="_blank" rel="noopener noreferrer" class="kc-chat-channel-btn kc-btn-fb" id="kcLinkMessenger">
                            <span class="left-content"><i class="fab fa-facebook-messenger"></i><span id="kcTextMessenger">${isEn ? 'Message on Messenger' : 'Nhắn Fanpage Messenger'}</span></span>
                            <i class="fas fa-arrow-right" style="font-size:12px;"></i>
                        </a>
                        <a href="tel:${siteContact.hotline}" class="kc-chat-channel-btn kc-btn-phone" id="kcLinkPhone">
                            <span class="left-content"><i class="fas fa-phone-alt"></i><span id="kcTextPhone">${isEn ? 'Hotline:' : 'Gọi Hotline:'} <strong id="kcPhoneNum">${siteContact.hotlineFormatted}</strong></span></span>
                            <i class="fas fa-arrow-right" style="font-size:12px;"></i>
                        </a>
                    </div>
                    <div class="kc-chat-quick-input-box">
                        <input type="text" id="kcQuickMessageInput" class="kc-chat-input" placeholder="${isEn ? 'Ask about sizing or gifts...' : 'Nhập câu hỏi hoặc mẫu cần tư vấn...'}">
                        <button class="kc-chat-send-btn" id="kcBtnSendQuick">${isEn ? 'Send' : 'Gửi'}</button>
                    </div>
                </div>
            </div>
            <button class="kc-chat-trigger-btn" id="btnToggleChatWidget" aria-label="Mở tư vấn">
                <div class="kc-chat-icon-wrap"><i class="fas fa-gem"></i><span class="kc-chat-badge-pulse"></span></div>
                <span class="kc-chat-btn-text" id="kcChatBtnLabel">${isEn ? 'Concierge' : 'Tư vấn riêng'}</span>
            </button>
        `;
        document.body.appendChild(container);

        const triggerBtn = document.getElementById('btnToggleChatWidget');
        const popover = document.getElementById('kcChatPopover');
        const closeBtn = document.getElementById('btnCloseChatPopover');
        const sendBtn = document.getElementById('kcBtnSendQuick');
        const inputField = document.getElementById('kcQuickMessageInput');

        triggerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = popover.classList.toggle('active');
            popover.setAttribute('aria-hidden', open ? 'false' : 'true');
            if (open && window.__KC_SITE_CONTENT__) applyContact(window.__KC_SITE_CONTENT__);
        });
        closeBtn.addEventListener('click', () => { popover.classList.remove('active'); popover.setAttribute('aria-hidden', 'true'); });
        document.addEventListener('click', (e) => { if (!container.contains(e.target)) popover.classList.remove('active'); });
        const trackContact = (channel) => {
            try {
                if (typeof window.gtag === 'function') {
                    window.gtag('event', 'click_contact_channel', { channel });
                }
            } catch (e) {}
        };
        const zLink = document.getElementById('kcLinkZalo');
        const mLink = document.getElementById('kcLinkMessenger');
        const pLink = document.getElementById('kcLinkPhone');
        if (zLink) zLink.addEventListener('click', () => trackContact('zalo'));
        if (mLink) mLink.addEventListener('click', () => trackContact('messenger'));
        if (pLink) pLink.addEventListener('click', () => trackContact('phone'));

        const send = () => { trackContact('zalo_quick_message'); window.open(siteContact.zalo, '_blank'); inputField.value = ''; popover.classList.remove('active'); };
        sendBtn.addEventListener('click', send);
        inputField.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChatWidget);
    else initChatWidget();
})();
