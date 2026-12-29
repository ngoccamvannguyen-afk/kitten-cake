// Kitten Charm - Bilingual Internationalization (i18n) Engine (VI / EN)
(function(window) {
    'use strict';

    const LANG_STORAGE_KEY = 'kittencharm_lang';
    const USD_RATE = 25000;

    try {
        const urlParams = new URLSearchParams(window.location.search);
        const langParam = urlParams.get('lang');
        if (langParam === 'en' || langParam === 'vi') {
            localStorage.setItem(LANG_STORAGE_KEY, langParam);
        }
    } catch (e) {}

    const COMMON_CARE_EN = 'Kitten Charm real gold-plated jewelry is crafted with enhanced color-retention plating, though mild oxidation may still occur naturally over time. Avoid wearing while showering or during heavy workouts, and store sealed inside the included anti-oxidation pouch when not in use.';
    const COMMON_WARRANTY_EN = 'Enjoy 7-day hassle-free returns (item unused with original box & accessories in resaleable condition), free replacement within 3 months for quality defects, and free repair/exchange within 6 months for manufacturing issues.';
    const COMMON_PACKAGING_EN = 'Each order includes 1 complimentary jewelry box + protective outer mailer + anti-oxidation pouch. Ordering multiple pieces and need extra gift boxes? Please leave an order note or message Kitten Charm!';
    const COMMON_SHELF_EN = `${COMMON_CARE_EN} ${COMMON_WARRANTY_EN}`;

    const productsI18n = {
        kc_1: {
            name: 'Coquette Letter Edit - Ribbon Charm Necklace',
            tag: '🎀 Charm Necklaces',
            badge: 'Best Seller • Coquette',
            description: 'Sweet layered heiress necklace featuring a delicate gold ribbon bow, faceted pink crystal heart, and sparkling CZ initial charm.',
            unitSubtext: '40+5cm • Bow 20×13mm',
            details: {
                brand: 'Kitten Charm',
                length: '40 + 5cm (adjustable)',
                size: 'Bow charm approx. 20 × 13mm (manual measurement may vary slightly)',
                material: 'Eco-friendly real gold-plated copper, pink crystal heart & pavé zircon initial charm.',
                ingredients: 'Eco-friendly real gold-plated copper • Adjustable 40+5cm chain • Bow charm approx. 20×13mm.',
                craftNote: '',
                care: COMMON_CARE_EN,
                warranty: COMMON_WARRANTY_EN,
                packaging: COMMON_PACKAGING_EN,
                shelfLife: COMMON_SHELF_EN
            }
        },
        kc_2: {
            name: 'Nova Oval Initial - Mother-of-Pearl Charm Necklace',
            tag: '✨ Charm Necklaces',
            badge: 'It-Girl Pick • Luxury',
            description: 'Iridescent oval mother-of-pearl medallion engraved with a gold starburst, paired with a mini star and CZ initial on a satellite chain.',
            unitSubtext: '40+5cm • Pendant 18mm',
            details: {
                brand: 'Kitten Charm',
                length: '40 + 5cm (adjustable)',
                size: 'Pendant diameter approx. 18mm (manual measurement may vary slightly)',
                material: 'Real gold-plated titanium steel chain • Eco-friendly real gold-plated copper pendant with starburst mother-of-pearl oval & zircon initial.',
                ingredients: 'Real gold-plated titanium steel chain + eco-friendly real gold-plated copper charm • 40+5cm chain • Pendant approx. 18mm.',
                craftNote: '',
                care: COMMON_CARE_EN,
                warranty: COMMON_WARRANTY_EN,
                packaging: COMMON_PACKAGING_EN,
                shelfLife: COMMON_SHELF_EN
            }
        },
        kc_3: {
            name: 'Seashell Whisper - Iridescent Pearl Necklace',
            tag: '🐚 Charm Necklaces',
            badge: 'Mermaid Glow',
            description: 'Iridescent natural white mother-of-pearl seashell pendant accented with a blush-pink square zircon and sparkling initial on a sleek snake chain.',
            unitSubtext: '40+5cm • Natural Shell',
            details: {
                brand: 'Kitten Charm',
                length: '40 + 5cm (adjustable)',
                size: 'Hand-cut natural white mother-of-pearl seashell charm',
                material: '18K gold-plated titanium steel snake chain • Natural white mother-of-pearl shell (iridescent sheen) • Pink square zircon + 18K gold-plated copper • 18K gold-plated copper initial charm.',
                ingredients: '18K gold-plated titanium steel snake chain, natural iridescent white mother-of-pearl shell, square pink zircon & 18K gold-plated copper initial.',
                craftNote: 'Natural shell notice: This charm is hand-cut from genuine mother-of-pearl shell, so our quality check rejects the vast majority of imperfect pieces. However, subtle variations in thickness, tint, or light natural markings may still appear on the back — these are normal traits of real shell (not defects or cracks) and are completely invisible while worn. If you require absolute perfection on the reverse side, please consider carefully before ordering.',
                care: COMMON_CARE_EN,
                warranty: COMMON_WARRANTY_EN,
                packaging: COMMON_PACKAGING_EN,
                shelfLife: COMMON_SHELF_EN
            }
        },
        kc_4: {
            name: 'Twin Charm Duo - Double Charm Initial Necklace',
            tag: '💖 Charm Necklaces',
            badge: 'Sparkle Duo',
            description: 'Sparkling duo pairing a pink-crystal gold heart, crystal star charm, and pavé CZ initial — made to layer with a teardrop choker.',
            unitSubtext: '40+5cm • Pendant 19mm',
            details: {
                brand: 'Kitten Charm',
                length: '40 + 5cm (adjustable)',
                size: 'Longest pendant charm approx. 19mm (manual measurement may vary slightly)',
                material: 'Gold-plated titanium steel chain • Eco-friendly gold-plated copper charms with pink crystal heart, star & zircon initial.',
                ingredients: 'Gold-plated titanium steel chain + eco-friendly gold-plated copper charms • 40+5cm chain • Longest charm approx. 19mm.',
                craftNote: '',
                care: COMMON_CARE_EN,
                warranty: COMMON_WARRANTY_EN,
                packaging: COMMON_PACKAGING_EN,
                shelfLife: COMMON_SHELF_EN
            }
        },
        kc_5: {
            name: 'Velvet Heart Letter - Pink Halo Heart Necklace',
            tag: '💗 Charm Necklaces',
            badge: 'Signature Gift',
            description: 'Sweet pink crystal heart framed by a shimmering halo ring and cursive zircon initial — presented in our signature starburst pink gift box.',
            unitSubtext: '40+5cm • Pendant 23mm',
            details: {
                brand: 'Kitten Charm',
                length: 'Approx. 40 + 5cm (adjustable)',
                size: 'Longest pendant charm approx. 23mm (manual measurement may vary slightly)',
                material: 'High color-retention eco-friendly real gold-plated copper, pink crystal halo heart & cursive zircon initial charm.',
                ingredients: 'High color-retention eco-friendly real gold-plated copper • Approx. 40+5cm chain • Longest charm approx. 23mm.',
                craftNote: '',
                care: COMMON_CARE_EN,
                warranty: COMMON_WARRANTY_EN,
                packaging: COMMON_PACKAGING_EN,
                shelfLife: COMMON_SHELF_EN
            }
        }
    };

    const categoriesI18n = {
        cat_necklace: { name: 'Charm Necklaces', badge: 'Hot' },
        cat_earrings: { name: 'Earrings', badge: 'Coming Soon' },
        cat_belly: { name: 'Belly Piercings', badge: 'Coming Soon' },
        cat_bracelet: { name: 'Bracelets & Bangles', badge: 'Coming Soon' }
    };

    const blogCategoriesI18n = {
        bcat_tips: { name: 'It-Girl Styling' },
        bcat_stories: { name: 'Charm Stories' },
        bcat_promos: { name: 'VIP Privileges' },
        bcat_storage: { name: 'Jewelry Care' },
        bcat_gifts: { name: 'Birthday Gifts' },
        bcat_trends: { name: 'Trends & New Drops' }
    };

    const articlesI18n = {
        art_1: {
            title: 'How to Layer A–Z Initial Charm Necklaces Like a Coquette Heiress',
            categoryName: 'It-Girl Styling',
            author: 'Kitten Charm Stylist',
            readTime: '6 min read',
            excerpt: 'Master the 3–5cm spacing rule, pair pearl chokers with A–Z charm necklaces, and build tangle-free Coquette stacks with our 40+5cm chains.',
            content: '<p><strong>Necklace layering</strong> is the fastest way to elevate a simple white dress or blouse into an effortlessly sweet <strong>Coquette &amp; Pink Glam</strong> statement. At <strong>Kitten Charm</strong>, every A–Z initial necklace is crafted on a <strong>40+5cm adjustable chain</strong> specifically so you can stack with clean spacing.</p><h2>1. The 3–5cm Spacing Rule</h2><p>Pair a 38cm pearl or teardrop choker at the base of your neck with a 40–45cm initial charm pendant such as <a href="/san-pham/coquette-letter-edit">Coquette Letter Edit</a> so the bow and zircon letter frame your collarbone without overlapping.</p><h2>2. Three Ready-to-Wear Layering Formulas</h2><ul><li><strong>Afternoon Tea:</strong> Pearl choker (38cm) + <a href="/san-pham/coquette-letter-edit">Coquette Letter Edit</a> (42–44cm).</li><li><strong>Evening Date:</strong> Minimal gold drop chain + <a href="/san-pham/twin-charm-duo">Twin Charm Duo</a> or <a href="/san-pham/velvet-heart-letter">Velvet Heart Letter</a>.</li><li><strong>Office Chic:</strong> Fine snake chain + <a href="/san-pham/nova-oval-initial">Nova Oval Initial</a> (18mm iridescent starburst medallion).</li></ul><h2>3. Keep Chains Tangle-Free</h2><p>Mix chain textures (snake chain, satellite bead chain, fine link) and store each piece separately in the complimentary anti-tarnish pouch. See our full <a href="/blog/cach-bao-quan-day-chuyen-ma-vang-18k-luon-sang-bong">18K gold-plated jewelry care guide</a>.</p>',
            tags: ['Coquette', 'Layering', 'Initial Necklace', 'Kitten Charm']
        },
        art_2: {
            title: 'Why A–Z Initial & Mother-of-Pearl Charm Necklaces Make the Best Gift',
            categoryName: 'Charm Stories',
            author: 'Kitten Charm Journal',
            readTime: '6 min read',
            excerpt: 'Every initial A–Z carries a personal story — paired with natural starburst mother-of-pearl, it becomes a thoughtful birthday keepsake under 400K VND.',
            content: '<p>Personalized gifts always leave a deeper impression than generic presents. An <strong>initial charm necklace</strong> lets you carry the first letter of your own name, your best friend, or someone you love right above your heart.</p><h2>The Meaning of Natural Mother-of-Pearl &amp; the North Star</h2><p>In <a href="/san-pham/nova-oval-initial">Nova Oval Initial</a> (360,000 VND), genuine iridescent mother-of-pearl is engraved with a golden starburst symbolizing light, peace, and individuality. For ocean-inspired glow, explore <a href="/san-pham/seashell-whisper">Seashell Whisper</a> (320,000 VND).</p><h2>How to Order Your Custom Initial</h2><p>Pick your preferred metal tone (<strong>Gold</strong> or <strong>Silver</strong>), select any letter from <strong>A to Z</strong>, and leave your birthday card message at checkout. All 5 designs are on <strong>10–15 day pre-order</strong>, so please place gift orders 12–15 days ahead of the celebration. Check out our <a href="/blog/uu-dai-vip-mua-tu-2-day-chuyen-charm-giam-10-phan-tram">combo perks (buy 2, get 10% off)</a>.</p>',
            tags: ['Initial Charm', 'Mother-of-Pearl', 'Birthday Gift', 'Nova Oval']
        },
        art_3: {
            title: 'How to Care for 18K Gold-Plated & Mother-of-Pearl Necklaces',
            categoryName: 'Jewelry Care',
            author: 'Kitten Charm Care',
            readTime: '6 min read',
            excerpt: 'Follow 5 simple boutique habits to keep your 18K gold-plated titanium steel, natural mother-of-pearl, and blush CZ crystals sparkling all year.',
            content: '<p>Follow the golden rule: <strong>“Last on, first off.”</strong> Proper daily habits drastically extend the glow of real gold-plated copper and 18K gold-plated titanium steel necklaces like <a href="/san-pham/seashell-whisper">Seashell Whisper</a> and <a href="/san-pham/twin-charm-duo">Twin Charm Duo</a>.</p><h2>5 Steps to Keep Plating Bright</h2><ul><li>Apply perfume, sunscreen, and lotion 5 minutes before putting on your necklace.</li><li>Remove before showering, swimming, exercising, or sleeping.</li><li>Wipe gently with a dry microfiber cloth after wearing.</li><li>Avoid harsh cleansers, toothpaste, lemon, or alcohol on mother-of-pearl shells.</li><li>Store each piece separately inside its complimentary Kitten Charm anti-tarnish pouch.</li></ul><h2>Warranty &amp; Peace of Mind</h2><p>Every order includes <strong>7-day returns</strong> (unworn with full packaging), <strong>3-month free replacement</strong> for quality defects, and <strong>6-month free technical repair warranty</strong>.</p>',
            tags: ['Jewelry Care', '18K Gold-Plated', 'Mother-of-Pearl', 'CZ']
        },
        art_4: {
            title: 'Kitten Charm VIP Perks: Buy 2 Get 10% Off + Starry Gift Box',
            categoryName: 'VIP Privileges',
            author: 'Kitten Charm Club',
            readTime: '5 min read',
            excerpt: 'Enjoy automatic 10% off your second necklace, voucher codes KITTEN10 & CHARM50, free District 7 shipping from 500K, and complimentary gift packaging.',
            content: '<p>Shopping for yourself and your bestie? Here is how to maximize savings at <strong>Kitten Charm</strong>:</p><ul><li><strong>Buy 2+ pieces:</strong> Automatic <strong>10% off</strong> the lowest-priced item in your bag.</li><li><strong>Voucher <code>KITTEN10</code>:</strong> 10% off your order total.</li><li><strong>Voucher <code>CHARM50</code>:</strong> 50,000 VND off orders from 500,000 VND.</li><li><strong>Shipping:</strong> Free District 7 express delivery from 500,000 VND (or code <code>FREESHIPQ7</code>); free nationwide shipping from 990,000 VND.</li></ul><p>Every order comes with a jewelry box, protective outer box, and anti-tarnish pouch. Visit our <a href="/products.html">Collection</a> or go straight to your <a href="/cart.html">Shopping Bag</a>. Stay tuned for upcoming <strong>Earrings</strong>, <strong>Belly Piercings</strong>, and <strong>Bracelets &amp; Bangles</strong>!</p>',
            tags: ['VIP Perks', 'Kitten Charm', 'District 7', 'Coming Soon']
        }
    };

    const translations = {
        vi: {
            nav_home: 'Trang chủ',
            nav_menu: 'Bộ sưu tập',
            nav_blog: 'Tạp chí',
            nav_tracking: 'Tra cứu',
            nav_gallery: 'Lookbook',
            nav_about: 'Thương hiệu',
            nav_about_full: 'Về Kitten Charm',
            nav_contact: 'Liên hệ',
            nav_cart: 'Giỏ hàng',
            nav_checkout: 'Thanh toán',
            nav_add_more: 'Chọn thêm trang sức',
            view_cart: 'Xem túi đồ của bạn',
            bc_home: 'Trang chủ',
            bc_menu: 'Bộ sưu tập',
            bc_catalog: 'Bộ sưu tập & Danh mục trang sức',
            bc_blog: 'Tạp chí & Cẩm nang phong cách',
            bc_tracking: 'Tra cứu tiến độ đơn hàng',
            bc_cart: 'Túi đồ & Thanh toán',
            hero_title_1: 'Lấp Lánh Tiểu Thư',
            hero_title_highlight: 'Chạm Nét Kiêu Kỳ',
            hero_btn_try: 'Khám Phá Bộ Sưu Tập',
            hero_btn_direction: 'Ghé Boutique Quận 7',
            hero_badge: 'Kitten Charm • Coquette Edit',
            menu_title_part1: 'Bộ Sưu Tập',
            menu_title_highlight: 'Kitten Charm',
            home_view_all_menu: 'Xem Toàn Bộ Bộ Sưu Tập Trang Sức',
            home_blog_title_part1: 'Tạp Chí &',
            home_blog_title_highlight: 'Cẩm Nang Phong Cách',
            home_blog_btn_all: 'Xem Tất Cả Bài Viết & Cẩm Nang',
            blog_read_more: 'Đọc chi tiết',
            blog_reading_time: 'phút đọc',
            blog_views: 'lượt xem',
            catalog_title: 'Bộ Sưu Tập',
            catalog_chip_all: 'Tất Cả Thiết Kế',
            catalog_search_ph: '🔍 Tìm dây chuyền chữ cái, xà cừ, nơ, tim hồng...',
            filter_price_all: 'Mọi mức giá',
            filter_price_u350: 'Dưới 350.000đ',
            filter_price_350_600: '350.000đ - 600.000đ',
            filter_price_o600: 'Trên 600.000đ',
            sort_default: 'Sắp xếp: Mặc định',
            sort_price_asc: 'Giá: Thấp đến cao',
            sort_price_desc: 'Giá: Cao đến thấp',
            sort_rating_desc: 'Đánh giá cao nhất',
            sort_name_asc: 'Tên: A đến Z',
            catalog_empty_title: 'Không tìm thấy thiết kế phù hợp!',
            catalog_empty_desc: 'Hãy thử thay đổi từ khóa tìm kiếm hoặc chọn xem lại "Tất Cả Thiết Kế" nhé.',
            catalog_empty_btn: 'Xem tất cả thiết kế',
            quick_modal_title: 'Chọn Màu & Chữ Cái A–Z',
            quick_modal_flavor_lbl: 'Chọn màu:',
            quick_modal_qty_lbl: 'Số lượng:',
            quick_modal_add_btn: 'Thêm Vào Túi Đồ',
            mini_cart_title: 'Túi Đồ Của Bạn',
            mini_cart_empty_title: 'Túi đồ đang trống!',
            mini_cart_empty_desc: 'Hãy chọn những thiết kế trang sức lấp lánh nhất để thêm vào túi nhé.',
            mini_cart_btn_continue: 'Khám phá bộ sưu tập',
            mini_cart_subtotal_lbl: 'Tạm tính giỏ hàng:',
            mini_cart_btn_checkout: 'Xem giỏ hàng & Thanh toán',
            cart_title_part1: 'Túi Đồ &',
            cart_title_part2: 'Thanh Toán',
            cart_subtitle: 'Kiểm tra thiết kế đã chọn và điền thông tin nhận hàng để Kitten Charm đóng hộp nhung giao tận tay nhé!',
            cart_empty_title: 'Túi đồ của bạn đang trống!',
            cart_empty_desc: 'Chưa có thiết kế trang sức nào được chọn. Hãy ghé xem bộ sưu tập Pink Glam & Old Money Chic mới nhất nhé.',
            cart_empty_btn: 'Khám phá bộ sưu tập',
            cart_card_order_items: 'Thiết Kế Đã Chọn',
            cart_btn_clear_cart: 'Xóa tất cả',
            cart_col_product: 'Sản phẩm',
            cart_col_price: 'Đơn giá',
            cart_col_qty: 'Số lượng',
            cart_col_total: 'Thành tiền',
            cart_delivery_heading: 'Thông Tin Giao Hàng',
            cart_delivery_hint: 'Giao tận nơi hoặc nhận tại boutique',
            lbl_cust_name: 'Họ và tên người nhận',
            lbl_cust_phone: 'Số điện thoại liên hệ',
            lbl_delivery_area: 'Khu vực nhận hàng',
            lbl_cust_address: 'Địa chỉ nhận hàng chi tiết',
            lbl_delivery_time: 'Thời gian giao mong muốn',
            lbl_greeting: 'Lời chúc ghi thiệp sáp / Khắc tên',
            lbl_note: 'Ghi chú thêm cho Kitten Charm',
            opt_area_q7: 'Nội thành Quận 7 (Phí ship 20.000đ • Giao hỏa tốc 1-2 giờ)',
            opt_area_other: 'Quận lân cận: Q1, Q4, Q8, Nhà Bè (Phí ship 30.000đ)',
            opt_area_other_hcm: 'Các quận khác TP.HCM & tỉnh thành (Phí ship 35.000đ)',
            opt_area_pickup: 'Tự đến nhận tại Boutique Quận 7 (Miễn phí ship)',
            opt_time_now: 'Giao sớm nhất có thể (1-2 giờ nội thành Q7)',
            opt_time_morning: 'Buổi trưa (11:30 - 13:30)',
            opt_time_afternoon: 'Buổi chiều (15:00 - 17:30)',
            opt_time_evening: 'Buổi tối (18:30 - 20:30)',
            opt_time_custom: 'Giờ hẹn khác (ghi ở ô bên dưới)',
            voucher_heading: 'Mã Ưu Đãi VIP',
            ph_voucher: 'Nhập mã ưu đãi...',
            btn_apply_voucher: 'Áp dụng',
            voucher_suggestion: 'Gợi ý mã:',
            summary_heading: 'Tóm Tắt Đơn Hàng',
            summary_subtotal: 'Tạm tính trang sức:',
            summary_shipping: 'Phí giao hàng:',
            summary_combo_discount: 'Ưu đãi VIP (Mua 2+ giảm 10% món rẻ nhất):',
            summary_voucher_discount: 'Giảm giá voucher:',
            summary_total: 'Tổng thanh toán:',
            payment_heading: 'Phương Thức Thanh Toán',
            pay_cod_title: 'Tiền mặt khi nhận hàng (COD)',
            pay_cod_desc: 'Kiểm tra hộp quà & sản phẩm ưng ý rồi mới thanh toán cho shipper.',
            pay_banking_title: 'Chuyển khoản VietQR (Napas 24/7)',
            pay_banking_desc: 'Quét mã QR VPBank nhanh chóng, chính xác, tiện lợi.',
            pay_paypal_title: 'PayPal (Khách Quốc Tế / International)',
            pay_paypal_desc: 'Thanh toán an toàn qua PayPal.Me cho khách quốc tế hoặc thẻ Visa/Mastercard.',
            btn_submit_checkout: 'Hoàn Tất Đặt Hàng',
            checkout_guarantee: 'Concierge Kitten Charm sẽ gọi điện hoặc nhắn tin xác nhận đơn trong 5–10 phút.',
            success_title: 'Đặt Hàng Thành Công!',
            success_sub: 'Cảm ơn nàng đã lựa chọn trang sức từ <strong>Kitten Charm</strong>.',
            vietqr_box_title: 'Mã VietQR Kitten Charm',
            vietqr_guide: 'Vui lòng quét mã trên app ngân hàng để chuyển khoản chính xác nhất.',
            footer_heading_contact: 'Liên Hệ Boutique',
            footer_heading_hours: 'Giờ Mở Cửa',
            footer_address_val: 'Quận 7, TP. Hồ Chí Minh',
            footer_weekdays: 'Thứ 2 - Thứ 6: 09:00 - 21:30',
            footer_weekends: 'Thứ 7 - CN: 09:00 - 22:00',
            footer_copy: '© 2026 Kitten Charm. Trang sức tiểu thư & phụ kiện sang chảnh.',
            tracking_title: 'Theo Dõi Đơn Hàng',
            tracking_btn_search: 'Tra Cứu',
            pdp_btn_add_cart: 'Thêm vào túi đồ',
            pdp_btn_buy_now: 'Mua ngay',
            pdp_subtotal: 'Tạm tính:',
            pdp_lbl_qty: 'Số lượng:',
            pdp_lbl_flavor: 'Chọn màu:',
            pdp_lbl_topping: 'Dịch vụ gói quà nâng cấp:',
            pdp_topping_price: 'Tùy chọn thêm',
            pdp_topping_selected: 'Đã chọn:',
            pdp_combo_badge: 'ĐẶC QUYỀN VIP',
            pdp_combo_text: 'Mua từ <strong>2 sản phẩm bất kỳ</strong>: Hệ thống tự động <strong>GIẢM 10% sản phẩm có giá thấp nhất</strong> trong giỏ hàng!',
            pdp_in_stock: 'Sẵn hàng tại boutique',
            pdp_pre_order: 'Đặt trước (Pre-order 10–15 ngày)',
            pdp_preorder_note: 'Hàng Pre-order từ 10–15 ngày kể từ khi xác nhận đơn.',
            pdp_tab3_preorder_title: 'Thời gian hàng Pre-order:',
            pdp_tab3_preorder_desc: '10–15 ngày kể từ khi chốt đơn. Khi hàng về boutique sẽ đóng gói và giao hỏa tốc ngay cho nàng!',
            cart_preorder_notice: 'Đơn hàng có sản phẩm Pre-order: Thời gian chuẩn bị & giao hàng dự kiến từ 10–15 ngày kể từ khi xác nhận đơn.',
            pdp_lbl_letter: 'Chọn chữ cái charm (A–Z):',
            legend_in_stock: 'Có sẵn',
            legend_pre_order: 'Pre-order',
            legend_out_of_stock: 'Hết',
            pdp_rating_count: '(Hơn 140+ nàng tiểu thư yêu thích)',
            pdp_large_order: 'Cần tư vấn chọn chữ cái hoặc đặt nhiều hộp quà?',
            pdp_chat_link: 'Nhắn tin Concierge Kitten Charm',
            spec_brand: 'Thương hiệu',
            spec_length: 'Chiều dài dây',
            spec_material: 'Chất liệu',
            spec_size: 'Kích thước charm',
            spec_craft_note_title: 'Lưu ý chất liệu vỏ trai tự nhiên',
            spec_care_title: 'Chăm sóc & Chống oxy hóa',
            spec_warranty_title: 'Đổi trả & Bảo hành',
            spec_packaging_title: 'Quy cách đóng gói',
            pdp_tab1_title: 'Thông số & Chất liệu tuyển chọn',
            pdp_tab1_li1: 'Không chứa niken hay chì, dịu nhẹ và an toàn cho làn da nhạy cảm.',
            pdp_tab1_li2: 'Độ hoàn thiện sắc nét, bắt sáng tinh tế dưới ánh nắng và đèn tiệc.',
            pdp_tab1_li3: 'Kiểm định kỹ từng khoen khóa & chấu đá trước khi đóng hộp gửi nàng.',
            pdp_tab2_title: 'Hướng dẫn bảo quản & Chính sách bảo hành',
            pdp_tab2_tips_head: 'Quy tắc vàng của các nàng Coquette:',
            pdp_tab2_tips_desc: 'Hãy đeo trang sức sau cùng (sau khi hoàn tất nước hoa & dưỡng da) và tháo ra đầu tiên trước khi tắm hoặc tập luyện để giữ lớp mạ vàng thật luôn sáng đẹp.',
            pdp_tab3_title: 'Chính sách giao hàng & Đóng gói Kitten Charm',
            pdp_tab3_d7_title: 'Nội thành Quận 7:',
            pdp_tab3_d7_desc: 'Đồng giá 20.000đ • Giao hỏa tốc 1–2 giờ.',
            pdp_tab3_other_title: 'Quận lân cận & TP.HCM:',
            pdp_tab3_other_desc: '30.000đ – 35.000đ • Đóng gói chống sốc & hộp quà chỉn chu.',
            pdp_tab3_free_title: 'Miễn phí giao hàng:',
            pdp_tab3_free_desc: 'Nội thành Quận 7 miễn ship cho đơn từ 500K. Các khu vực khác miễn ship cho đơn từ 990K!',
            pdp_related_title: 'Thiết Kế <span class="highlight">Phối Kèm Hoàn Hảo</span>',
            pdp_related_subtitle: 'Gợi ý các món trang sức được các nàng tiểu thư yêu thích phối cùng nhau.',
            hero_eyebrow: 'Parisian Coquette Jewelry • Quận 7',
            cameo_necklace_title: 'Dây Chuyền Charm',
            cameo_necklace_pill: '5 mẫu Pre-order • 10–15 ngày',
            cameo_earrings_title: 'Khuyên Tai',
            cameo_belly_title: 'Khuyên Rốn',
            cameo_bracelet_title: 'Vòng / Kiềng Tay',
            cameo_soon_pill: 'Sắp ra mắt',
            menu_subtitle: 'Tất cả 5 thiết kế hiện đang mở Pre-order từ 10–15 ngày. Chọn màu Gold hoặc Silver và chữ cái A–Z yêu thích trên từng sản phẩm!',
            tab_ingredients: 'Thông số & Chất liệu',
            tab_preservation: 'Bảo quản & Bảo hành',
            tab_shipping: 'Giao hàng & Đóng gói'
        },
        en: {
            nav_home: 'Home',
            nav_menu: 'Collection',
            nav_blog: 'Journal',
            nav_tracking: 'Track Order',
            nav_gallery: 'Lookbook',
            nav_about: 'Maison',
            nav_about_full: 'About Kitten Charm',
            nav_contact: 'Contact',
            nav_cart: 'Bag',
            nav_checkout: 'Checkout',
            nav_add_more: 'Add More Pieces',
            view_cart: 'View your bag',
            bc_home: 'Home',
            bc_menu: 'Collection',
            bc_catalog: 'Jewelry Collection',
            bc_blog: 'Style Journal & Care Guides',
            bc_tracking: 'Order Tracking',
            bc_cart: 'Shopping Bag & Checkout',
            hero_title_1: 'Heiress Energy',
            hero_title_highlight: 'Unapologetically Radiant',
            hero_btn_try: 'Shop the Collection',
            hero_btn_direction: 'Visit District 7 Boutique',
            hero_badge: 'Kitten Charm • Coquette Edit',
            menu_title_part1: 'Signature',
            menu_title_highlight: 'Edit',
            home_view_all_menu: 'Explore Full Jewelry Collection',
            home_blog_title_part1: 'Style Journal &',
            home_blog_title_highlight: 'Care Guides',
            home_blog_btn_all: 'Read All Journal Stories',
            blog_read_more: 'Read More',
            blog_reading_time: 'min read',
            blog_views: 'views',
            catalog_title: 'Collection',
            catalog_chip_all: 'All Pieces',
            catalog_search_ph: '🔍 Search initial necklaces, bow, mother-of-pearl...',
            filter_price_all: 'All Prices',
            filter_price_u350: 'Under $14 (350K)',
            filter_price_350_600: '$14 - $24 (350K-600K)',
            filter_price_o600: 'Over $24 (600K+)',
            sort_default: 'Sort: Featured',
            sort_price_asc: 'Price: Low to High',
            sort_price_desc: 'Price: High to Low',
            sort_rating_desc: 'Top Rated',
            sort_name_asc: 'Name: A to Z',
            catalog_empty_title: 'No matching pieces found!',
            catalog_empty_desc: 'Try another keyword or reset to "All Pieces".',
            catalog_empty_btn: 'View All Pieces',
            quick_modal_title: 'Select Color & Letter A–Z',
            quick_modal_flavor_lbl: 'Select color:',
            quick_modal_qty_lbl: 'Quantity:',
            quick_modal_add_btn: 'Add to Bag',
            mini_cart_title: 'Your Shopping Bag',
            mini_cart_empty_title: 'Your bag is empty!',
            mini_cart_empty_desc: 'Curate your sparkling stack by adding pieces to your bag.',
            mini_cart_btn_continue: 'Shop the Collection',
            mini_cart_subtotal_lbl: 'Bag Subtotal:',
            mini_cart_btn_checkout: 'View Bag & Checkout',
            cart_title_part1: 'Shopping Bag &',
            cart_title_part2: 'Checkout',
            cart_subtitle: 'Review your curated jewelry pieces and delivery details for velvet-box express shipping.',
            cart_empty_title: 'Your shopping bag is empty!',
            cart_empty_desc: 'Explore our Pink Glam & Old Money Chic collection to add your favorites.',
            cart_empty_btn: 'Shop Collection',
            cart_card_order_items: 'Selected Pieces',
            cart_btn_clear_cart: 'Clear All',
            cart_col_product: 'Piece',
            cart_col_price: 'Price',
            cart_col_qty: 'Qty',
            cart_col_total: 'Total',
            cart_delivery_heading: 'Delivery Details',
            cart_delivery_hint: 'Express courier or boutique pickup',
            lbl_cust_name: 'Recipient Full Name',
            lbl_cust_phone: 'Phone Number',
            lbl_delivery_area: 'Delivery Area',
            lbl_cust_address: 'Detailed Address',
            lbl_delivery_time: 'Preferred Delivery Time',
            lbl_greeting: 'Wax-Seal Card Note / Engraving',
            lbl_note: 'Additional Notes for Boutique',
            opt_area_q7: 'District 7 (20,000đ • Express 1-2 hrs)',
            opt_area_other: 'Nearby Districts: D1, D4, D8, Nha Be (30,000đ)',
            opt_area_other_hcm: 'Other HCMC Districts & Provinces (35,000đ)',
            opt_area_pickup: 'Pick up at District 7 Boutique (Free)',
            opt_time_now: 'As soon as possible (1-2 hrs in D7)',
            opt_time_morning: 'Midday (11:30 - 13:30)',
            opt_time_afternoon: 'Afternoon (15:00 - 17:30)',
            opt_time_evening: 'Evening (18:30 - 20:30)',
            opt_time_custom: 'Other time (specify in notes)',
            voucher_heading: 'VIP Promo Code',
            ph_voucher: 'Enter code...',
            btn_apply_voucher: 'Apply',
            voucher_suggestion: 'Try codes:',
            summary_heading: 'Order Summary',
            summary_subtotal: 'Jewelry Subtotal:',
            summary_shipping: 'Shipping Fee:',
            summary_combo_discount: 'VIP Privilege (2+ pieces, 10% off lowest):',
            summary_voucher_discount: 'Voucher Discount:',
            summary_total: 'Total Payment:',
            payment_heading: 'Payment Method',
            pay_cod_title: 'Cash on Delivery (COD)',
            pay_cod_desc: 'Inspect your velvet gift box before paying the courier.',
            pay_banking_title: 'VietQR Bank Transfer (24/7)',
            pay_banking_desc: 'Instant VPBank VietQR scan with exact amount.',
            pay_paypal_title: 'PayPal (International)',
            pay_paypal_desc: 'Secure payment via PayPal.Me for international cards.',
            btn_submit_checkout: 'Complete Order',
            checkout_guarantee: 'Kitten Charm Concierge will confirm your order within 5–10 minutes.',
            success_title: 'Order Confirmed!',
            success_sub: 'Thank you for choosing <strong>Kitten Charm</strong>.',
            vietqr_box_title: 'Kitten Charm VietQR',
            vietqr_guide: 'Scan using any Vietnamese banking app for exact transfer details.',
            footer_heading_contact: 'Boutique Contact',
            footer_heading_hours: 'Opening Hours',
            footer_address_val: 'District 7, Ho Chi Minh City',
            footer_weekdays: 'Mon - Fri: 09:00 AM - 09:30 PM',
            footer_weekends: 'Sat - Sun: 09:00 AM - 10:00 PM',
            footer_copy: '© 2026 Kitten Charm. Heiress-Inspired Jewelry & Chic Accessories.',
            tracking_title: 'Track Your Order',
            tracking_btn_search: 'Track',
            pdp_btn_add_cart: 'Add to Bag',
            pdp_btn_buy_now: 'Buy Now',
            pdp_subtotal: 'Subtotal:',
            pdp_lbl_qty: 'Quantity:',
            pdp_lbl_flavor: 'Select color:',
            pdp_lbl_topping: 'Luxury gift upgrades:',
            pdp_topping_price: 'Optional add-on',
            pdp_topping_selected: 'Selected:',
            pdp_combo_badge: 'VIP PRIVILEGE',
            pdp_combo_text: 'Buy <strong>2+ pieces</strong>: Automatically enjoy <strong>10% OFF the lowest-priced item</strong> in your bag!',
            pdp_in_stock: 'In stock at boutique',
            pdp_pre_order: 'Pre-order (10–15 days)',
            pdp_preorder_note: 'Pre-order lead time: 10–15 days after order confirmation.',
            pdp_tab3_preorder_title: 'Pre-order Lead Time:',
            pdp_tab3_preorder_desc: '10–15 days from order confirmation. Express dispatched immediately upon arrival at our boutique!',
            cart_preorder_notice: 'Pre-order items in bag: Estimated preparation & delivery time is 10–15 days from order confirmation.',
            pdp_lbl_letter: 'Select initial charm (A–Z):',
            legend_in_stock: 'In Stock',
            legend_pre_order: 'Pre-order',
            legend_out_of_stock: 'Sold Out',
            pdp_rating_count: '(Loved by 140+ Coquette girls)',
            pdp_large_order: 'Need help choosing letters or extra gift boxes?',
            pdp_chat_link: 'Message Kitten Charm Concierge',
            spec_brand: 'Brand',
            spec_length: 'Chain Length',
            spec_material: 'Material',
            spec_size: 'Charm Size',
            spec_craft_note_title: 'Natural Mother-of-Pearl Notice',
            spec_care_title: 'Care & Anti-Oxidation',
            spec_warranty_title: 'Returns & Warranty',
            spec_packaging_title: 'Packaging Details',
            pdp_tab1_title: 'Specifications & Curated Materials',
            pdp_tab1_li1: 'Nickel-free and lead-free, gentle and safe for sensitive skin.',
            pdp_tab1_li2: 'Crisp finishing that sparkles gracefully in both daylight and evening light.',
            pdp_tab1_li3: 'Every clasp and stone setting is quality-checked before boxing.',
            pdp_tab2_title: 'Care Guide & Warranty Policy',
            pdp_tab2_tips_head: 'The Coquette Golden Rule:',
            pdp_tab2_tips_desc: 'Put jewelry on last (after perfume & skincare) and take it off first before showering or exercising to keep the real gold plating radiant.',
            pdp_tab3_title: 'Kitten Charm Shipping & Packaging',
            pdp_tab3_d7_title: 'District 7 (HCMC):',
            pdp_tab3_d7_desc: 'Flat 20,000đ • Express 1–2 hour delivery.',
            pdp_tab3_other_title: 'Nearby Districts & Nationwide:',
            pdp_tab3_other_desc: '30,000đ – 35,000đ • Shock-proof outer mailer & boutique box.',
            pdp_tab3_free_title: 'Free Shipping:',
            pdp_tab3_free_desc: 'Free in District 7 on orders from 500K VND. Other areas free from 990K VND!',
            pdp_related_title: 'Perfectly <span class="highlight">Paired Pieces</span>',
            pdp_related_subtitle: 'Curated designs our Coquette girls love to layer together.',
            hero_eyebrow: 'Parisian Coquette Jewelry • District 7',
            cameo_necklace_title: 'Charm Necklaces',
            cameo_necklace_pill: '5 Pre-order • 10–15 days',
            cameo_earrings_title: 'Earrings',
            cameo_belly_title: 'Belly Piercings',
            cameo_bracelet_title: 'Bracelets & Bangles',
            cameo_soon_pill: 'Coming Soon',
            menu_subtitle: 'All 5 designs are open for Pre-order (10–15 days). Pick Gold or Silver and your favorite A–Z initial charm!',
            tab_ingredients: 'Specs & Materials',
            tab_preservation: 'Care & Warranty',
            tab_shipping: 'Shipping & Packaging'
        }
    };

    const MaisonI18n = {
        getLang() {
            try {
                const v = localStorage.getItem(LANG_STORAGE_KEY);
                return (v === 'en' || v === 'vi') ? v : 'vi';
            } catch (e) {
                return 'vi';
            }
        },

        setLang(lang) {
            if (lang !== 'en' && lang !== 'vi') return;
            try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
            document.documentElement.lang = lang;
            this.updateSwitcherButtons(lang);
            this.applyTranslations();
            window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
        },

        formatMoney(val) {
            const num = Number(val) || 0;
            if (this.getLang() === 'en') {
                return `$${(num / USD_RATE).toFixed(2)} USD`;
            }
            return num.toLocaleString('vi-VN') + 'đ';
        },

        getTranslatedProduct(raw) {
            if (!raw || this.getLang() !== 'en') return raw;
            const t = productsI18n[raw.id];
            if (!t) return raw;
            return {
                ...raw,
                name: t.name || raw.name,
                tag: t.tag || raw.tag,
                badge: t.badge || raw.badge,
                description: t.description || raw.description,
                unitSubtext: t.unitSubtext || raw.unitSubtext,
                details: { ...(raw.details || {}), ...(t.details || {}) }
            };
        },

        getTranslatedProductName(name) {
            if (this.getLang() !== 'en' || !name) return name;
            const map = {
                'Coquette Letter Edit - Dây chuyền nơ mềm mại': 'Coquette Letter Edit - Ribbon Charm Necklace',
                'Nova Oval Initial - Charm oval xà cừ & chữ cái': 'Nova Oval Initial - Mother-of-Pearl Charm Necklace',
                'Seashell Whisper - Dây chuyền xà cừ ánh ngọc': 'Seashell Whisper - Iridescent Pearl Necklace',
                'Twin Charm Duo - Dây chuyền đôi charm chữ': 'Twin Charm Duo - Double Charm Initial Necklace',
                'Velvet Heart Letter - Dây chuyền tim hồng & chữ': 'Velvet Heart Letter - Pink Halo Heart Necklace'
            };
            return map[name] || name;
        },

        getTranslatedFlavor(f) { return f; },
        getTranslatedTopping(t) { return (typeof t === 'object' && t) ? t.name : t; },

        getTranslatedCategory(raw) {
            if (!raw || this.getLang() !== 'en') return raw;
            const t = categoriesI18n[raw.id];
            return t ? { ...raw, name: t.name, badge: t.badge } : raw;
        },

        getTranslatedBlogCategory(raw) {
            if (!raw || this.getLang() !== 'en') return raw;
            const t = blogCategoriesI18n[raw.id];
            return t ? { ...raw, name: t.name } : raw;
        },

        getTranslatedArticle(raw) {
            if (!raw || this.getLang() !== 'en') return raw;
            const t = articlesI18n[raw.id];
            return t ? { ...raw, ...t } : raw;
        },

        scanAndTranslateDynamic() {},

        applyTranslations() {
            const lang = this.getLang();
            const dict = translations[lang] || translations.vi;
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key]) el.innerHTML = dict[key];
            });
            document.querySelectorAll('[data-i18n-ph]').forEach(el => {
                const key = el.getAttribute('data-i18n-ph');
                if (dict[key]) el.setAttribute('placeholder', dict[key]);
            });
            document.querySelectorAll('[data-i18n-title]').forEach(el => {
                const key = el.getAttribute('data-i18n-title');
                if (dict[key]) el.setAttribute('title', dict[key]);
            });
        },

        updateSwitcherButtons(lang) {
            document.querySelectorAll('.btn-lang-toggle').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
            });
        },

        initSwitcherUI() {
            const currentLang = this.getLang();
            document.documentElement.lang = currentLang;
            this.updateSwitcherButtons(currentLang);

            document.addEventListener('click', (e) => {
                const btn = e.target.closest('.btn-lang-toggle');
                if (btn) {
                    const chosenLang = btn.getAttribute('data-lang');
                    if (chosenLang) this.setLang(chosenLang);
                    return;
                }
                const mobBtn = e.target.closest('.mobile-menu-btn');
                const navList = document.querySelector('.nav-list');
                if (mobBtn && navList) {
                    const isOpen = navList.classList.toggle('active');
                    mobBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                    const icon = mobBtn.querySelector('i');
                    if (icon) {
                        icon.classList.toggle('fa-bars', !isOpen);
                        icon.classList.toggle('fa-times', isOpen);
                    }
                    return;
                }
                if (e.target.closest('.nav-list a')) {
                    const nav = document.querySelector('.nav-list');
                    if (nav && nav.classList.contains('active')) {
                        nav.classList.remove('active');
                        const mBtn = document.querySelector('.mobile-menu-btn');
                        if (mBtn) mBtn.setAttribute('aria-expanded', 'false');
                        const icon = document.querySelector('.mobile-menu-btn i');
                        if (icon) { icon.classList.add('fa-bars'); icon.classList.remove('fa-times'); }
                    }
                }
            });

            if (currentLang !== 'vi') {
                this.applyTranslations();
            }
        }
    };

    window.KittenI18n = MaisonI18n;
    window.MaisonI18n = MaisonI18n;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => MaisonI18n.initSwitcherUI());
    } else {
        MaisonI18n.initSwitcherUI();
    }
})(window);
