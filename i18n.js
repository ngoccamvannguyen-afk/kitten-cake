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

    const productsI18n = {
        kc_1: {
            name: 'Coquette Letter Edit - Ribbon Charm Necklace',
            tag: '🎀 Charm Necklaces',
            badge: 'Best Seller • Coquette',
            description: 'Sweet layered heiress necklace featuring a delicate gold ribbon bow, faceted pink crystal heart, and sparkling CZ initial charm.',
            unitSubtext: '18K Plated • CZ',
            details: {
                shelfLife: 'Complimentary polishing & clasp care at Kitten Charm. Avoid direct perfume contact.',
                ingredients: '18K gold plated titanium steel, delicate bow charm, pink faceted crystal heart & A-Z CZ initial.'
            }
        },
        kc_2: {
            name: 'Nova Oval Initial - Mother-of-Pearl Charm Necklace',
            tag: '✨ Charm Necklaces',
            badge: 'It-Girl Pick • Luxury',
            description: 'Iridescent oval mother-of-pearl medallion engraved with a gold starburst, paired with a mini star and CZ initial on a satellite chain.',
            unitSubtext: 'MOP • 18K Gold',
            details: {
                shelfLife: 'Wipe gently with a soft dry cloth after wearing to preserve the pearlescent sheen.',
                ingredients: 'Hypoallergenic 18K gold plated titanium steel, natural mother-of-pearl oval & CZ initial charm.'
            }
        },
        kc_3: {
            name: 'Seashell Whisper - Iridescent Pearl Necklace',
            tag: '🐚 Charm Necklaces',
            badge: 'Mermaid Glow',
            description: 'Iridescent mother-of-pearl seashell pendant accented with a blush-pink square gem and sparkling CZ initial on a sleek snake chain.',
            unitSubtext: 'Iridescent Shell',
            details: {
                shelfLife: 'Store separately in the included anti-tarnish pouch away from sharp objects.',
                ingredients: '18K gold plated snake chain, mother-of-pearl shell charm, pink crystal & pavé CZ initial.'
            }
        },
        kc_4: {
            name: 'Twin Charm Duo - Double Charm Initial Necklace',
            tag: '💖 Charm Necklaces',
            badge: 'Sparkle Duo',
            description: 'Sparkling duo pairing a pink-crystal gold heart, crystal star charm, and pavé CZ initial — made to layer with a teardrop choker.',
            unitSubtext: 'Twin Charm • 18K',
            details: {
                shelfLife: 'Includes anti-tarnish zip pouch and Kitten Charm jewelry care guide.',
                ingredients: '18K gold plated titanium steel, pink crystal heart, star charm & A-Z pavé CZ initial.'
            }
        },
        kc_5: {
            name: 'Velvet Heart Letter - Pink Halo Heart Necklace',
            tag: '💗 Charm Necklaces',
            badge: 'Signature Gift',
            description: 'Sweet pink crystal heart framed by a shimmering halo ring and cursive CZ initial — presented in our iconic starburst pink gift box.',
            unitSubtext: 'Pink Crystal • VIP',
            details: {
                shelfLife: 'Includes mini polishing cloth and Kitten Charm signature gift card.',
                ingredients: '18K gold plated snake chain, pink faceted heart halo pendant & cursive CZ initial.'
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
        bcat_stories: { name: 'Craftsmanship' },
        bcat_promos: { name: 'VIP Privileges' },
        bcat_storage: { name: 'Jewelry Care' }
    };

    const articlesI18n = {
        art_1: {
            title: 'How to Layer Rose Gold Necklaces Like a Beverly Hills Heiress',
            categoryName: 'It-Girl Styling',
            author: 'Kitten Charm Stylist',
            readTime: '3 min read',
            excerpt: 'With just two delicate chains spaced 4–5cm apart, turn a minimalist outfit into an effortlessly expensive statement.',
            content: '<p><strong>Jewelry layering</strong> is every It-Girl\'s secret weapon. At <strong>Kitten Charm</strong>, true luxury lives in clean proportions and calibrated sparkle.</p><h3>1. The 4cm Spacing Rule</h3><p>Start with a delicate 38–40cm collar chain, then layer a 45cm pearl pendant to frame your collarbone in a flattering V-silhouette.</p><h3>2. Balance Warm Metals &amp; Soft Tones</h3><p>Champagne and rose gold complement blush satin, cream tweed, and crisp white tailoring effortlessly.</p>',
            tags: ['Layering', 'It-Girl', 'Necklaces', 'Old Money']
        },
        art_2: {
            title: 'Rose Quartz Blush: Why Chic Women Never Tire of Pink',
            categoryName: 'Craftsmanship',
            author: 'Kitten Charm Editorial',
            readTime: '4 min read',
            excerpt: 'Paired with brushed 18K gold and architectural teardrop cuts, pink becomes a symbol of unapologetic confidence.',
            content: '<p>In fine jewelry, pink feels timeless when grounded in crisp facets and warm gold tones.</p><h3>Faceted Brilliance</h3><p>Each stone in our <strong>Rose Quartz</strong> edit is cut to catch ambient candlelight and afternoon sun alike.</p>',
            tags: ['Rose Quartz', 'Rings', 'Pink Glam']
        },
        art_3: {
            title: 'How to Keep S925 Silver & Pearls Glowing Like Day One',
            categoryName: 'Jewelry Care',
            author: 'Kitten Charm Care Team',
            readTime: '3 min read',
            excerpt: 'Simple boutique habits that preserve mirror plating and lustrous pearls for years.',
            content: '<p>Follow the golden rule: <strong>“Last on, first off.”</strong></p><h3>Avoid Direct Fragrance</h3><p>Let perfume and skincare dry completely before putting on pearl or plated pieces.</p><h3>Store in Individual Velvet</h3><p>Every Kitten Charm order arrives with an anti-tarnish zip pouch and soft velvet box.</p>',
            tags: ['Jewelry Care', 'S925 Silver', 'Pearls']
        },
        art_4: {
            title: 'VIP Heiress Privilege: Buy 2 Pieces & Get 10% Off the Second',
            categoryName: 'VIP Privileges',
            author: 'Kitten Charm Club',
            readTime: '2 min read',
            excerpt: 'Build your signature stack and enjoy automatic 10% off the lowest-priced piece plus complimentary District 7 delivery from 500K.',
            content: '<p>This season, enjoy exclusive boutique perks:</p><ul><li><strong>Buy 2+ pieces:</strong> Automatic <strong>10% off</strong> the lowest-priced item in your bag.</li><li>Apply code <code>KITTEN10</code> for 10% off or <code>CHARM50</code> for 50,000 VND off orders from 500K.</li><li>Complimentary express District 7 shipping on orders from 500,000 VND.</li></ul>',
            tags: ['Privileges', 'VIP Club', 'Gifts', 'District 7']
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
            catalog_search_ph: '🔍 Tìm dây chuyền, nhẫn đá hồng, ngọc trai...',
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
            quick_modal_title: 'Chọn Phiên Bản / Size',
            quick_modal_flavor_lbl: 'Màu mạ / Size yêu thích:',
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
            pdp_lbl_flavor: 'Chọn màu mạ / size:',
            pdp_lbl_topping: 'Dịch vụ gói quà nâng cấp:',
            pdp_topping_price: 'Tùy chọn thêm',
            pdp_topping_selected: 'Đã chọn:',
            pdp_combo_badge: 'ĐẶC QUYỀN VIP',
            pdp_combo_text: 'Mua từ <strong>2 sản phẩm bất kỳ</strong>: Hệ thống tự động <strong>GIẢM 10% sản phẩm có giá thấp nhất</strong> trong giỏ hàng!',
            pdp_in_stock: 'Sẵn hàng tại boutique',
            tab_ingredients: 'Chất liệu & Chế tác',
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
            catalog_search_ph: '🔍 Search necklaces, rose quartz, pearls...',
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
            quick_modal_title: 'Select Finish / Size',
            quick_modal_flavor_lbl: 'Preferred finish / size:',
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
            pdp_lbl_flavor: 'Select finish / size:',
            pdp_lbl_topping: 'Luxury gift upgrades:',
            pdp_topping_price: 'Optional add-on',
            pdp_topping_selected: 'Selected:',
            pdp_combo_badge: 'VIP PRIVILEGE',
            pdp_combo_text: 'Buy <strong>2+ pieces</strong>: Automatically enjoy <strong>10% OFF the lowest-priced item</strong> in your bag!',
            pdp_in_stock: 'In stock at boutique',
            tab_ingredients: 'Materials & Craft',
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
                'Dây Chuyền Layer Ngọc Trai Aurelia': 'Aurelia Layered Pearl Necklace',
                'Set Đá Hồng Giọt Lệ Rose Quartz': 'Rose Quartz Teardrop Jewelry Set',
                'Bông Tai Ngọc Trai Chandelier': 'Velvet Chandelier Pearl Earrings',
                'Lắc Tay Ngọc Trai Baroque Petite': 'Petite Baroque Pearl Bracelet',
                'Vòng Cứng Sculptural Blush Cuff': 'Sculptural Blush Resin Cuff',
                'Set Quà Tặng VIP Pink Heirloom': 'Pink Heirloom VIP Gift Set'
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

            this.applyTranslations();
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
