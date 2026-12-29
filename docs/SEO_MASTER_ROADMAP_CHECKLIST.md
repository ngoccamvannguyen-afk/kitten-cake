# Lộ Trình & Checklist Triển Khai SEO – AEO – GEO Toàn Diện — Kitten Charm

> **Website chính thức (hiện tại):** `https://kitten-charm.vercel.app`  
> **Kênh mạng xã hội chuẩn:** Facebook [`kittencharmvn`](https://www.facebook.com/kittencharmvn/) · Instagram [`@kittencharmvn`](https://instagram.com/kittencharmvn) · TikTok [`@kittencharmvn`](https://tiktok.com/@kittencharmvn)  
> **Khu vực trọng tâm:** Quận 7, TP. Hồ Chí Minh & giao toàn quốc  
> **Chuẩn đối chiếu:** Cẩm nang SEO – GEO – AEO (12 Chuyên đề Kstudy K0826)  
> **Skill vận hành dự án:** [`KittenCharmSEO`](../.agents/skills/kitten-charm-seo/SKILL.md) · **Sổ tiến độ sống:** [`progress-tracker.md`](../.agents/skills/kitten-charm-seo/references/progress-tracker.md) · **Script kiểm định:** `node .agents/skills/kitten-charm-seo/scripts/verify-seo.js`  
> **Cập nhật lần cuối:** 29/12/2026

---

## GIAI ĐOẠN 0 — Chuẩn Hóa Pháp Nhân Số, Domain & Đo Lường *(P0)*

- [x] **0.1.** Chốt 01 domain chính thức tạm thời: `https://kitten-charm.vercel.app` (sẵn sàng chuyển sang tên miền riêng khi mua).
- [ ] **0.2.** *(Thao tác ngoài code — Chủ web)* Xác minh Google Search Console (GSC) cho `https://kitten-charm.vercel.app/`, gửi lại `/sitemap.xml` và chạy URL Inspection cho Trang chủ, `/products`, `/blog`, 5 trang `/san-pham/:slug` và 4 bài `/blog/:slug`.
- [ ] **0.3.** *(Thao tác ngoài code — Chủ web)* Xác minh Bing Webmaster Tools, nộp `/sitemap.xml` và tạo API key IndexNow để đẩy URL mới nhanh vào Bing / Copilot.
- [ ] **0.4.** *(Thao tác ngoài code — Chủ web)* Đổi tên Google Analytics 4 (`G-P8GQHZB1XP`) từ `Kitten Cake Website` → `Kitten Charm Website`, đổi ngành sang **Mua sắm / Thời trang & Trang sức**, đánh dấu Key Events (`purchase`, `begin_checkout`, `add_to_cart`, `click_contact_channel`).
- [x] **0.5.** Cài đặt GA4 E-commerce & Conversion events trong mã nguồn: `view_item`, `select_letter` (`product.js`), `add_to_cart` (`cart.js` & `post.js`), `begin_checkout` & `purchase` (`cart-page.js`), `click_contact_channel` (`chat-widget.js`), `blog_to_product_click` (`post.js`).
- [x] **0.6.** Đồng bộ handle social mới (`facebook.com/kittencharmvn/`, `instagram.com/kittencharmvn`, `tiktok.com/@kittencharmvn`, `m.me/kittencharmvn`) trên toàn bộ HTML, JS, JSON-LD và `data/content.json`.
- [ ] **0.7.** *(Khi sẵn sàng)* Chuyển email `kittencake7dis@gmail.com` sang email thương hiệu Kitten Charm riêng và bổ sung địa chỉ số nhà cụ thể tại Quận 7.

---

## GIAI ĐOẠN 1 — Tầng 1: Nền Tảng Kỹ Thuật, Crawlability & Core Web Vitals *(CĐ 1 & CĐ 12)*

- [x] **1.1.** Sửa xung đột `robots.txt`: gỡ `Disallow` trên `/cart`, `/cart.html`, `/order-tracking`, `/order-tracking.html` (để Googlebot đọc thẻ `noindex, follow`) và cấp phép tường minh cho `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`.
- [x] **1.2.** Tạo file `/llms.txt` tóm tắt thương hiệu, 5 dòng sản phẩm, giá, chất liệu, chính sách bảo hành/pre-order/vận chuyển và danh sách URL trụ cột cho LLMs.
- [x] **1.3.** Sửa lỗi **Soft 404** trong `api/index.js`: `/san-pham/:slug` hoặc `/blog/:slug` không khớp sẽ trả đúng HTTP `404` kèm `404.html` (riêng URL bánh cũ `menu_*` giữ HTTP `410 Gone`).
- [x] **1.4.** Chuẩn hóa **Clean URLs** (`/`, `/products`, `/blog`, `/cart`, `/order-tracking`, `/san-pham/:slug`, `/blog/:slug`) kèm redirect **301** từ `.html` (bảo toàn query string trong `server.js` và `redirects` trong `vercel.json`). Cập nhật toàn bộ link nội bộ sang Clean URLs.
- [x] **1.5.** Nâng cấp `/sitemap.xml` sang Clean URLs và bổ sung `<lastmod>` (`YYYY-MM-DD`) cho 100% URL.
- [x] **1.6.** Bổ sung `width="310" height="310" loading="lazy"` cho 2 ảnh QR trong `cart.html`, chặn truy cập công khai `/docs/*`, `/scripts/*`, `/data/*` và thêm HTTP Security Headers cơ bản trong `vercel.json`.
- [x] **1.7.** Dọn dẹp 56 ảnh bánh cũ / UUID / trùng lặp không còn tham chiếu trong `tai-nguyen/` (giải phóng 5.88 MB).
- [ ] **1.8.** *(Sau khi deploy)* Đo lại Google PageSpeed Insights (Mobile & Desktop) cho 7 mẫu URL và xác minh header `X-Vercel-Cache: HIT` cho `/api/content` & SSR.
- [ ] **1.9.** *(Tùy chọn Đợt 2)* Tách lazy-load `i18n-en.min.js` để giảm dung lượng JS ban đầu cho khách dùng Tiếng Việt.

---

## GIAI ĐOẠN 2 — Tầng 2: On-page Trang Tiền, Image SEO & Schema `@graph` *(CĐ 2, 3, 5, 11)*

- [x] **2.1.** Sửa meta description, OpenGraph, Twitter và `CollectionPage` JSON-LD của `/products` phản ánh đúng 5 mẫu dây chuyền charm chữ cái A–Z (`320k–380k`).
- [x] **2.2.** Sửa link gãy `/products.html?category=cat_giftset` ở sidebar `post.html` thành `/products?category=cat_necklace`.
- [x] **2.3.** Tinh chỉnh `<title>` và `<meta name="description">` của Trang chủ (`/`) và Trang Blog (`/blog`) đúng chuẩn độ dài (Title ≤ 60 ký tự, Description 145–155 ký tự).
- [x] **2.4.** Bổ sung khối giới thiệu SEO & FAQ ngắn trên `/products` (kèm `FAQPage` schema), khối FAQ 3 câu trên `/san-pham/:slug` (khớp `FAQPage` schema), và SSR sẵn thông số kỹ thuật từ `product.details`.
- [x] **2.5.** Hỗ trợ `?q=` trên `products.js` để tương thích `WebSite.SearchAction`.
- [x] **2.6.** Nâng cấp Alt Text mô tả cho thumbnail PDP, bài viết liên quan SSR/client và ảnh minh họa trong 4 bài Pillar theo chuẩn AI Vision.
- [x] **2.7.** Nâng cấp đồ thị Schema JSON-LD `@graph`:
  - `index.html`: `JewelryStore` (`sameAs` mới, `areaServed`, `priceRange` `320.000đ - 380.000đ`) + `WebSite` (`publisher`, `SearchAction`).
  - `/san-pham/:slug`: `Product` (`material`, `color`, `priceValidUntil`, `shippingDetails`, `hasMerchantReturnPolicy`, `seller`) + `BreadcrumbList` + `FAQPage`.
  - `/blog/:slug`: `BlogPosting` (`author` nâng cấp sang `Person`, `publisher` liên kết `@id`) + `BreadcrumbList` + `FAQPage`.
- [ ] **2.8.** *(Sau khi deploy)* Kiểm tra 100% mẫu trang qua **Google Rich Results Test** & **Schema Markup Validator**.

---

## GIAI ĐOẠN 3 — Tầng 3: Hạ Tầng Blog AEO/GEO & Content 90 Ngày *(CĐ 2, 4, 5, 9, 10)*

- [x] **3.1.** Triển khai **Mục lục tự động (TOC)** + sinh `id` cho toàn bộ thẻ `<h2>`/`<h3>` (cả SSR trong `api/index.js` và client-side trong `post.js` có nút thu gọn/mở rộng).
- [x] **3.2.** Bổ sung **Author Bio Box (E-E-A-T)** cuối mỗi bài viết (`post.html` + `api/index.js` + `post.js`).
- [x] **3.3.** Nâng cấp 4 bài Pillar hiện có (`art_1`–`art_4`) đạt chuẩn AEO/GEO:
  - 01 khối **Quick Answer** (50–55 từ, Inverted Pyramid) ngay dưới đoạn Sapo.
  - 02 ảnh sản phẩm WebP thực tế kèm `<figcaption>` & Alt Text AI Vision.
  - 01–02 **External Link uy tín** (`Wikipedia` — Coquette, Cubic zirconia, Nacre, Gold plating, Titanium, Jewellery).
  - Chuẩn hóa toàn bộ internal links sang Clean URLs và cập nhật `updatedDate: 2026-12-29`.
- [ ] **3.4.** Sản xuất và xuất bản đợt bài Content 90 ngày theo `docs/SEO_KEYWORD_AND_90DAY_CONTENT_PLAN.md` *(tiến độ: **8/90 bài** — đã xong Đợt 1 gồm 4 bài P0: Ngày 1 `day-chuyen-chu-cai-a-z-chuan-tieu-thu`, Ngày 2 `qua-sinh-nhat-cho-ban-gai-duoi-400k`, Ngày 3 `qua-sinh-nhat-cho-ban-than-nu`, Ngày 18 `qua-valentine-14-2-cho-ban-gai-phong-cach-tieu-thu`)*:
  - Tháng 1 (P0): Đã xong Ngày 1, 2, 3, 18; tiếp theo Đợt 2 gồm Ngày 4, 9, 10, 19 (8/3), 20 (40+5cm), 22–24 (A–Z) và nhóm quà lễ Tết/Pre-order 10–15 ngày.
  - Tháng 2: Cụm Coquette, phối theo cổ áo, chất liệu mạ vàng 18K / thép titan / xà cừ tự nhiên.
  - Tháng 3: BOFU review so sánh 5 SKU, Local Quận 7/TP.HCM & đón trước danh mục Vòng tay / Khuyên tai / Khuyên rốn.

---

## GIAI ĐOẠN 4 — Tầng 4: Local SEO, Entity Stacking, Social Flywheel & Backlink *(CĐ 6, 7, 8)*

- [ ] **4.1.** Tạo & xác minh **Google Business Profile (GBP)** cho Kitten Charm tại Quận 7, danh mục `Jewelry Store`, đăng ảnh geotag, xin đánh giá 5 sao và phản hồi 100% review trong 24h (SOP 09).
- [ ] **4.2.** Social Entity Stacking: đồng bộ 15–20 hồ sơ chính thức (Facebook, Instagram, TikTok, YouTube, Pinterest, LinkedIn, Threads, Medium, About.me...) cùng logo/NAP và nhúng vào `sameAs`.
- [ ] **4.3.** Content Flywheel: tái chế mỗi bài Pillar thành 1 video ngắn TikTok/Reels/Shorts + 1 bộ ảnh Carousel/Infographic Pinterest/Facebook.
- [ ] **4.4.** Linkable Assets & Backlink White-Hat: xây bảng ý nghĩa 26 chữ cái A–Z / hướng dẫn đo size theo cổ áo, triển khai outreach Guest Post / PR (SOP 07), theo dõi **Google Alerts** cho `"Kitten Charm"` và rà soát file `disavow.txt` định kỳ (SOP 08).

---

## GIAI ĐOẠN 5 — Vận Hành Định Kỳ, KPI & Giám Sát GEO

- [ ] **5.1.** Quét kỹ thuật 2 tuần/lần (GSC / Screaming Frog) kiểm tra 404, redirect chain, chỉ mục và Core Web Vitals.
- [ ] **5.2.** Thứ Hai hàng tuần xuất báo cáo GSC/GA4 tìm từ khóa Top 11–20 có Impressions cao để bổ sung H2/AEO/Internal Link đẩy vào Top 10.
- [ ] **5.3.** GEO Live Probing 2 tuần/lần trên Perplexity AI, ChatGPT Search và Google AI Overviews với 10–15 câu hỏi cốt lõi để đo **AI Citation Rate**.
- [ ] **5.4.** Theo dõi KPI: Index URL > 85% (T1–T3) / > 98% (T4–T6), CWV vùng Xanh > 75% / 100%, Top 0 Snippets 3–5 / 15–30, AI Citations ≥ 5 / ≥ 30, Organic Clicks tăng trưởng 20–35%/tháng.
