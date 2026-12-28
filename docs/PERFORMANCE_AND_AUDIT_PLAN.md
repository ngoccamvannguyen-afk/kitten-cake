# Kế Hoạch Tối Ưu Hiệu Năng & Checklist Audit Tổng Thể — Kitten Cake

> **Website production:** `https://www.kittencake.click/`  
> **Repository:** `https://github.com/ngoccamvannguyen-afk/kitten-cake.git` (nhánh `main`)  
> **Cập nhật lần cuối:** 28/12/2026  
> **Trạng thái:** Đợt 1 **Đã hoàn thành & Deploy** (`60fb098`, `98d1533`, `2c1a0e2`) · Đợt 2 **Sẵn sàng Audit & Triển khai gộp**

---

## Tổng Quan Kiến Trúc & Mục Tiêu

### Kiến trúc hiện tại
- **Runtime / Hosting:** Vercel + Express (`server.js` đóng vai trò entrypoint chính, `api/index.js` xử lý REST API và SSR cho `/san-pham/:slug`, `/blog/:slug`, `/sitemap.xml`).
- **Dữ liệu:** `data/content.json` (kèm bản sao lưu `data/content.backup.json` và `inMemoryContent` cache khi chạy serverless).
- **Tài nguyên tĩnh:** `tai-nguyen/` (giữ ảnh gốc `.jpg`/`.png` cho `og:image`/`twitter:image` & favicon; ảnh storefront dùng `.webp`).
- **Công cụ tối ưu (devDependencies):** `sharp` và `esbuild` qua:
  - `scripts/optimize-images.js` → `npm.cmd run optimize:images`
  - `scripts/build-assets.js` → `npm.cmd run build:assets`
  - Chạy gộp cả hai: `npm.cmd run optimize`

### Mục tiêu Core Web Vitals & Lighthouse

| Trang | Performance (Trước -> Mục tiêu) | LCP Mobile (Trước -> Mục tiêu) | CLS (Trước -> Mục tiêu) | Accessibility (Trước -> Mục tiêu) | Best Practices | SEO |
|---|---|---|---|---|---|---|
| **Trang chủ (`/`)** | 68 / 75 -> **≥ 95 / 98** | 9.3 s -> **≤ 2.0 s** | 0.154 / 0.386 -> **≤ 0.02** | 87 / 93 -> **≥ 98** | **100** | **100** |
| **Thực đơn (`/products.html`)** | 86 / 99 -> **≥ 96 / 99** | 4.1 s -> **≤ 1.8 s** | 0.017 / 0.012 -> **≤ 0.02** | 83 / 88 -> **≥ 98** | **100** | **100** |
| **Chi tiết SP (`/san-pham/:slug`)** | 89 / 99 -> **≥ 95 / 99** | 3.7 s -> **≤ 1.8 s** | 0.028 / 0.039 -> **≤ 0.02** | 80 / 80 -> **≥ 98** | 96 -> **100** | **100** |
| **Blog (`/blog.html`)** | 68 / 79 -> **≥ 95 / 98** | 3.7 s -> **≤ 1.8 s** | 0.472 / 0.468 -> **≤ 0.02** | 90 / 96 -> **≥ 98** | **100** | **100** |

---

## Phần 1 — Baseline Audit (Google PageSpeed Insights Trước Tối Ưu — 25/12/2026)

> *Dữ liệu người dùng thực (CrUX Field Data): chưa có (`No Data`). Toàn bộ số liệu bên dưới là Lab Data đo bằng Google PageSpeed Insights.*

| URL | Thiết bị | Perf | A11y | BP | SEO | Agentic | FCP | LCP | TBT | CLS | SI |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | Mobile | **68** | 87 | 100 | 100 | 0/2 | 1.7 s | **9.3 s** | 0 ms | **0.154** | 2.2 s |
| `/` | Desktop | **75** | 93 | 100 | 100 | 1/2 | 0.5 s | 1.8 s | 0 ms | **0.386** | 0.7 s |
| `/products.html` | Mobile | **86** | 83 | 100 | 100 | 1/2 | 1.7 s | **4.1 s** | 0 ms | 0.017 | 1.7 s |
| `/products.html` | Desktop | **99** | 88 | 100 | 100 | 1/2 | 0.5 s | 0.9 s | 0 ms | 0.012 | 0.6 s |
| `/san-pham/donut-xop-mem-signature` | Mobile | **89** | **80** | **96** | 100 | 1/2 | 1.7 s | **3.7 s** | 0 ms | 0.028 | 1.7 s |
| `/san-pham/donut-xop-mem-signature` | Desktop | **99** | **80** | **96** | 100 | 1/2 | 0.4 s | 0.8 s | 0 ms | 0.039 | 0.5 s |
| `/blog.html` | Mobile | **68** | 90 | 100 | 100 | 0/2 | 1.7 s | **3.7 s** | 0 ms | **0.472** | 1.7 s |
| `/blog.html` | Desktop | **79** | 96 | 100 | 100 | 1/2 | 0.5 s | 0.9 s | 0 ms | **0.468** | 0.6 s |

### Nguyên nhân gốc rễ đã phát hiện

| Mức độ | Vấn đề | Vị trí trong mã nguồn | Tác động |
|---|---|---|---|
| **P0** | Ảnh quá nặng & chưa nén WebP (`cover-banner.png` 1,823.5 KB, `logo.jpg` 55.6 KB `720×720`, `oreo-cheesecake.jpg` `1200×1200`) | `tai-nguyen/*`, `data/content.json` | Tốn dư **2.4–2.7 MiB** ở trang chủ (tổng 3,571 KiB) |
| **P0** | Hero LCP tải trùng 2 lần (`donut-collection.jpg` vs `donut-collection-1791974653397.jpg`) & ảnh đầu trên `/products.html` gắn `loading="lazy"` | `index.html`, `app.js`, `products.html`, `products.js` | LCP Mobile **9.3 s** (`/`) và **4.1 s** (`/products.html`) |
| **P0** | Vùng `#featuredArticleBanner` & `#blogArticlesGrid` rỗng trước khi JS chạy; thiếu `width`/`height` trên `<img>`; `.lang-switcher-wrap` chèn động | `blog.html`, `blog.js`, `index.html`, `i18n.js`, `style.css` | CLS **0.472 / 0.468** (`/blog.html`), **0.154 / 0.386** (`/`) |
| **P0** | Tài nguyên chặn render: `i18n.js` đồng bộ trong `<head>`, Font Awesome & Google Fonts chặn render | Toàn bộ 7 file HTML storefront | Chặn render **840–900 ms** trên Mobile |
| **P1** | 4 lỗi HTTP 404 console do quên `normImg(flavorObj.image)` (`/san-pham/tai-nguyen/donut-*.jpg`) | `product.js` | Trừ Best Practices xuống **96** |
| **P1** | Gọi trùng lặp `fetch('/api/content')` & thiếu `Cache-Control` cho static/SSR/API công khai | `chat-widget.js`, `api/index.js`, `server.js`, `vercel.json` | Tăng TTFB & tốn serverless invocation |
| **P1** | Animation `kcChatPulse` dùng `box-shadow` (non-composited) | `chat-widget.js` | Cảnh báo GPU repaint trên mọi trang |
| **P1** | CSS (74.8 KB) & JS (~230 KB) chưa minify | `style.css`, các file `*.js` | Dư ~10–14 KiB truyền tải (gzip) |
| **P2** | Độ tương phản thấp (`.btn-primary` `#ff9a9e` + `#fff` = **2.05:1**, `#f6416c` + `#fff` = **3.56:1**, `.stock-pill` `#2ec4b6`, chữ xám `#888`/`#a4b0be`) | `style.css` | Điểm Accessibility **80–90** |
| **P2** | Thiếu `<main>`, `aria-label` nút icon, `<label>` cho `<select>`/`<input>`, nhảy heading `h1 -> h3`, trùng text link `"Chi tiết"` / `"Đọc chi tiết"`, double-toggle `.mobile-menu-btn` | Các file HTML & JS storefront | Trừ Accessibility & lỗi UX menu mobile |

---

## Phần 2 — Các Hạng Mục ĐÃ HOÀN THÀNH & DEPLOY (Đợt 1)

**Commits đã push lên `origin/main`:**
- `60fb098` — `perf: optimize images to WebP, minify CSS/JS, fix LCP/CLS/404 and A11y`
- `98d1533` — `fix(server): explicitly serve minified CSS/JS and cache /tai-nguyen assets on Vercel`
- `2c1a0e2` — `fix(server): use static literal paths for minified JS so Vercel bundles them`

### Giai đoạn 1: Tối ưu hình ảnh WebP & hợp nhất tài nguyên
- [x] Cài đặt `sharp` và `esbuild` vào `devDependencies` (`package.json`), cấu hình script `optimize:images`, `build:assets`, `optimize` (đổi tên từ `build` để Vercel không báo lỗi thiếu `public/`).
- [x] Tạo `scripts/optimize-images.js` xuất **21 biến thể WebP** vào `tai-nguyen/`:

| Ảnh nguồn | Dung lượng gốc | Ảnh WebP đầu ra | Dung lượng WebP | Kích thước | Mức giảm |
|---|---:|---|---:|---|---:|
| `cover-banner.png` | 1,823.5 KB | `cover-banner.webp` | **68.3 KB** | `1200×447` | **96%** |
| `cover-banner.png` | 1,823.5 KB | `cover-banner-640.webp` | **26.2 KB** | `640×238` | **99%** |
| `logo.jpg` | 55.6 KB | `logo-96.webp` | **2.7 KB** | `96×96` | **95%** |
| `donut-collection.jpg` | 189.3 KB | `donut-collection.webp` | **155.0 KB** | `828×953` | **18%** |
| `donut-collection.jpg` | 189.3 KB | `donut-collection-480.webp` | **68.2 KB** | `480×552` | **64%** |
| `donut-signature.jpg` | 132.6 KB | `donut-signature.webp` | **93.3 KB** | `720×960` | **30%** |
| `tart-trung.jpg` | 138.8 KB | `tart-trung.webp` | **106.0 KB** | `720×960` | **24%** |
| `oreo-cheesecake.jpg` | 106.8 KB | `oreo-cheesecake.webp` | **41.1 KB** | `720×720` | **62%** |
| `panna-cotta.jpg` | 92.7 KB | `panna-cotta.webp` | **53.3 KB** | `720×1080` | **43%** |
| `donut-box.jpg` | 110.9 KB | `donut-box.webp` | **68.3 KB** | `720×710` | **38%** |
| `donut-varieties.jpg` | 70.7 KB | `donut-varieties.webp` | **56.2 KB** | `460×672` | **21%** |
| `about-poster.jpg` | 173.9 KB | `about-poster.webp` | **65.5 KB** | `720×964` | **62%** |
| `donut-choco.jpg` | 106.0 KB | `donut-choco.webp` / `-80.webp` | **33.2 KB** / **1.8 KB** | `800×598` / `80×80` | **69% / 98%** |
| `donut-vani.jpg` | 132.4 KB | `donut-vani.webp` / `-80.webp` | **44.7 KB** / **1.8 KB** | `800×598` / `80×80` | **66% / 99%** |
| `donut-dau.jpg` | 124.0 KB | `donut-dau.webp` / `-80.webp` | **39.1 KB** / **1.7 KB** | `800×598` / `80×80` | **68% / 99%** |
| `donut-matcha.jpg` | 139.3 KB | `donut-matcha.webp` / `-80.webp` | **45.3 KB** / **1.9 KB** | `800×598` / `80×80` | **67% / 99%** |
| `qr-vpbank.png` | 37.8 KB | `qr-vpbank.webp` (lossless) | **20.4 KB** | `310×310` | **46%** |

- [x] Hợp nhất `donut-collection.jpg` và `donut-collection-1791974653397.jpg` thành `/tai-nguyen/donut-collection.webp`.
- [x] Cập nhật 34 đường dẫn ảnh trong `data/content.json` sang root-relative `/tai-nguyen/*.webp`.

### Giai đoạn 2: Minify CSS/JS & Xóa Render-Blocking
- [x] Tạo `scripts/build-assets.js` minify `style.css` và 9 file JS storefront:

| File | Dung lượng gốc | Sau minify | Mức giảm |
|---|---:|---:|---:|
| `style.css -> style.min.css` | 74.8 KB | **53.9 KB** | **28%** |
| `i18n.js -> i18n.min.js` | 86.8 KB | **59.9 KB** | **31%** |
| `app.js -> app.min.js` | 35.7 KB | **21.7 KB** | **39%** |
| `products.js -> products.min.js` | 31.5 KB | **19.9 KB** | **37%** |
| `product.js -> product.min.js` | 35.6 KB | **22.2 KB** | **38%** |
| `blog.js -> blog.min.js` | 13.0 KB | **8.7 KB** | **33%** |
| `post.js -> post.min.js` | 13.9 KB | **8.4 KB** | **40%** |
| `cart.js -> cart.min.js` | 18.7 KB | **9.1 KB** | **51%** |
| `order-tracking.js -> order-tracking.min.js` | 17.5 KB | **13.8 KB** | **21%** |
| `chat-widget.js -> chat-widget.min.js` | 22.9 KB | **18.4 KB** | **20%** |

- [x] Thêm `<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>` trên cả 7 file HTML storefront.
- [x] Chuyển Google Fonts & Font Awesome sang `<link rel="preload" as="style" onload="...">` kèm `<noscript>`.
- [x] Chuyển `/i18n.min.js?v=20261228` và toàn bộ script cuối `<body>` sang `defer`.

### Giai đoạn 3: Tối ưu LCP & Triệt tiêu CLS
- [x] Preload ảnh Hero LCP (`/tai-nguyen/donut-collection.webp` kèm `imagesrcset`/`imagesizes` + `fetchpriority="high"`) trên `index.html`.
- [x] Viết `setImgSrcIfChanged()` trong `app.js` để không tải lại ảnh Hero khi URL không đổi; giữ nguyên DOM tĩnh của `#menu` khi dữ liệu khớp.
- [x] Pre-render sẵn banner nổi bật (`art_1`), 4 category chips và 3 thẻ bài viết (`art_2..4`) trong `blog.html` + `min-height: 780px` cho `.blog-list-page main`.
- [x] Đổi link `post.html?id=...` trong `blog.js` sang `/blog/<slug>` và `product.html?id=...` trong `products.html` sang `/san-pham/<slug>`.
- [x] Gỡ `loading="lazy"` ở 2 thẻ sản phẩm đầu trên `products.html` / `products.js`, thêm `fetchpriority="high"` cho ảnh đầu.
- [x] Nhúng `<!-- SSR_PRELOAD_IMAGE -->` và `<!-- SSR_INITIAL_DATA -->` (`<script id="ssrInitialData" type="application/json">`) trong `api/index.js` cho trang sản phẩm & bài viết.
- [x] Thêm `@font-face` (`Quicksand Fallback`, `Pacifico Fallback`), `aspect-ratio` cho `.hero-image img` & `.brand-strip-img img`, `min-width`/`min-height` và pre-render HTML nút `.lang-switcher` tĩnh.

### Giai đoạn 4: Sửa 404, GPU Animation & HTTP Caching
- [x] Bọc `normImg(flavorObj.image)` trong `product.js` và dùng ảnh mini `80×80` (`/tai-nguyen/donut-*-80.webp`) → xóa sạch 4 lỗi HTTP 404.
- [x] Đổi `@keyframes kcChatPulse` trong `chat-widget.js` sang pseudo-element `::after` dùng `transform: scale()` + `opacity` (chạy trên GPU compositor).
- [x] Tái sử dụng `window.__KC_SITE_CONTENT__`, `window.__KC_CONTENT_PROMISE__`, `#ssrInitialData` và `localStorage` để tránh gọi trùng `/api/content`.
- [x] Cấu hình `Cache-Control` trong `vercel.json`, `api/index.js` (`s-maxage=60, stale-while-revalidate=300` cho API công khai & SSR) và `server.js` (`max-age=86400` cho `*.min.css`/`*.min.js`, `max-age=31536000, immutable` cho `/tai-nguyen/*`).
- [x] Khai báo route tường minh bằng chuỗi literal cho `style.min.css` và cả 9 file `*.min.js` trong `server.js` để `@vercel/nft` đóng gói đủ file.

### Giai đoạn 5: Accessibility & Dọn Listener
- [x] Cập nhật màu tương phản chuẩn WCAG AA trong `style.css` (`--primary-btn-bg: #d6336c` hover `#b82358`, `--accent-color: #c42058`, `.stock-pill` `#0f6d63`, `.footer-bottom` `#b8b8b8`, nút nổi `"Chat ngay"` gradient `#c42058 -> #d6336c`).
- [x] Bổ sung `<main id="main-content">`, `aria-label` cho nút icon & link `"Chi tiết"`/`"Đọc chi tiết"`, `<label class="sr-only">` cho input/select, sửa thứ tự heading (`h1 -> h2 -> h3`), thêm `aria-hidden="true" tabindex="-1"` cho link bọc ảnh.
- [x] Xóa các click listener `.mobile-menu-btn` bị gắn trùng trong `index.html`, `product.js`, `products.js`, `blog.js`, `post.js`, `order-tracking.js`; đồng bộ `aria-expanded` trong `i18n.js`.

### Giai đoạn 6: QA Cục Bộ & Xác Minh Production
- [x] `npm.cmd run build:assets` & `node --check` toàn bộ file JS: **PASS**.
- [x] Browser QA trên `localhost:3000` (4 trang chính): **0 lỗi Console, 0 lỗi HTTP 404/500**.
- [x] Sửa 2 lỗi QA phát hiện và xác minh lại **PASS**:
  1. Bổ sung kiểm tra `data-lang` trong `app.js` / `blog.js` để chuyển `VI -> EN -> VI` khôi phục đúng tiếng Việt trên thẻ sản phẩm động & blog.
  2. Thêm `flex-direction: column` cho `.mini-cart-content-wrap` (`cart.js` / `style.css`) và nâng `z-index` mini-cart drawer lên `10000` / `10001` (cao hơn nút Chat ngay `9998`).
- [x] Xác minh trực tiếp trên production `https://www.kittencake.click/`: **20/20 URL HTTP 200** (trang, SSR, API, `style.min.css`, 9 `*.min.js`, 4 ảnh `.webp`).

---

## Phần 3 — Backlog Audit Mở Rộng & Kế Hoạch Tối Ưu Đợt 2

Dùng danh sách này để audit thêm các hạng mục khác rồi xử lý gộp trong 1 lượt.

### A. Đo lại Google PageSpeed Insights (Post-Deploy Đợt 1)
- [ ] Đo lại Mobile & Desktop trên `https://pagespeed.web.dev/` và điền kết quả vào bảng dưới:

| URL | Thiết bị | Perf (Sau) | A11y (Sau) | BP (Sau) | SEO (Sau) | FCP | LCP | TBT | CLS | SI | Ghi chú còn lại |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/` | Mobile | | | | | | | | | | |
| `/` | Desktop | | | | | | | | | | |
| `/products.html` | Mobile | | | | | | | | | | |
| `/products.html` | Desktop | | | | | | | | | | |
| `/san-pham/donut-xop-mem-signature` | Mobile | | | | | | | | | | |
| `/san-pham/donut-xop-mem-signature` | Desktop | | | | | | | | | | |
| `/blog.html` | Mobile | | | | | | | | | | |
| `/blog.html` | Desktop | | | | | | | | | | |
| `/blog/bi-quyet-an-donut-ngon-chuan-vi-quan-7` | Mobile / Desktop | | | | | | | | | | *(chưa đo trước đó)* |
| `/cart.html` | Mobile / Desktop | | | | | | | | | | *(chưa đo trước đó)* |
| `/order-tracking.html` | Mobile / Desktop | | | | | | | | | | *(chưa đo trước đó)* |

### B. Tối ưu CSS & Icon sâu hơn (Giảm Unused CSS ~25 KiB + bỏ Font Awesome CDN)
- [ ] **Thay Font Awesome CDN bằng inline SVG sprite:** Hiện toàn site chỉ dùng ~20–25 icon, nhưng đang tải toàn bộ `all.min.css` (~16 KiB gzip) + webfont `.woff2` (~80–100 KiB) từ `cdnjs.cloudflare.com`. Thay bằng SVG sprite nội bộ sẽ xóa hẳn 1 domain bên thứ 3 và giảm mạnh Unused CSS.
- [ ] **Tách CSS theo trang hoặc Critical CSS:** Hiện `style.min.css` (53.9 KB thô) gộp toàn bộ style Trang chủ + Catalog + PDP + Cart + Blog + Tracking. Có thể tách thành:
  - `base.min.css` (biến, header, footer, nút, modal, lang-switcher)
  - `home.min.css`, `catalog.min.css`, `pdp.min.css`, `cart.min.css`, `blog.min.css`, `tracking.min.css`
- [ ] **Tự host Google Fonts (`Quicksand`, `Pacifico` subset Tiếng Việt `.woff2`)** hoặc giảm trọng lượng font không dùng để loại bỏ 2 kết nối DNS/TLS tới `fonts.googleapis.com` / `fonts.gstatic.com`.
- [ ] **Kiểm tra header `Cache-Control` thực tế của `/api/content` và SSR trên Vercel:** Đợt 1 thấy `CC=[public]` khi kiểm tra qua `Invoke-WebRequest`; cần kiểm tra header `s-maxage=60, stale-while-revalidate=300` & `X-Vercel-Cache` (`MISS -> HIT`) trong DevTools/curl để chắc chắn CDN đang cache đúng.

### C. Tối ưu JavaScript & Kiến trúc i18n
- [ ] **Tách từ điển Tiếng Anh (`i18n-en.min.js`) để lazy-load:** `i18n.min.js` hiện nặng **59.9 KB** dù đa số khách dùng Tiếng Việt. Chỉ tải `i18n-en.min.js` khi người dùng chọn `EN` hoặc `localStorage.kitten_lang === 'en'`.
- [ ] **Tách ~780 dòng inline JavaScript trong `cart.html`** sang file `cart-page.js` → `cart-page.min.js` (`defer`, có `Cache-Control` dài hạn và route literal trong `server.js`).
- [ ] **Chuẩn hóa `404.html`:** Kiểm tra & cập nhật `404.html` dùng `style.min.css`, `logo-96.webp`, font non-blocking và `<main>`.
- [ ] **Sửa hiển thị thanh category chips trên `/products.html` ở `1280px`:** QA lần 1 ghi nhận có thanh cuộn ngang nhẹ — tinh chỉnh `padding`/`gap` để hiển thị gọn trên 1 hàng ở desktop.
- [ ] **Kiểm tra lại ảnh lazy trên `/san-pham/:slug` (3 thẻ `"Món Ngon Thường Mua Kèm"`):** Đảm bảo tải bình thường khi người dùng cuộn xuống và không để khoảng hồng trống lâu.
- [ ] **Xác nhận không còn `GET /api/content -> net::ERR_ABORTED`** do điều hướng nhanh hoặc race condition.

### D. Dọn kho tài nguyên (`tai-nguyen/`) & Nâng cấp ảnh
- [ ] **Audit và dọn các file ảnh không còn tham chiếu** trong `tai-nguyen/` (sau khi grep kiểm tra toàn bộ repo kể cả `data/content.json`, `admin/`, `api/`):
  - 3 file PNG lớn chưa theo dõi (> 5.2 MB tổng): `65c394ce-e50b-410b-9692-deba97757ed6.png` (2.21 MB), `8286a0f8-f14f-46ad-9e16-1fa829e1a12a.png` (2.20 MB), `cc3a9b59-651b-4328-8910-e0744e16e8c7.png` (836 KB).
  - Các file trùng có hậu tố `(1).jpg` (`6fd2977c... (1).jpg`, `adfa5f78... (1).jpg`, `c0774969... (1).jpg`).
  - Các file UUID / timestamp cũ không dùng trên site (`donut-collection-1791974653397.jpg`, `donut-signature-1791965150697.jpg`, `qr-thanhtoan.png`, `qr-vpbank-raw.png`, `qr-vpbank-square.png`...).
- [ ] **Nâng cấp AVIF + WebP (`<picture>`)** cho ảnh Hero (`donut-collection`) và Banner (`cover-banner`) để giảm thêm 20–35% dung lượng so với WebP.
- [ ] **Thêm `srcset` / bản `480w`** cho các ảnh sản phẩm trong lưới (`tart-trung`, `donut-signature`, `donut-box`, `panna-cotta`) để Mobile không tải ảnh `720px–960px` thừa.
- [ ] **Kiểm tra nén thêm `donut-collection.webp`:** Hiện `828×953` ở quality 80 còn `155 KB` (mobile dùng bản `480w` `68.2 KB`); cân nhắc giảm quality xuống `72–75` nếu không giảm chất lượng hiển thị rõ rệt.

### E. Bảo mật (Security) & Admin CMS (`/admin`, `api/index.js`, `server.js`)
- [ ] **Loại bỏ mật khẩu admin plain-text `admin / 123` trong `data/content.json`:** Chuyển sang biến môi trường Vercel (`ADMIN_USER`, `ADMIN_PASSWORD_HASH`) dùng `crypto.scrypt` / `bcrypt`.
- [ ] **Nâng cấp xác thực token Admin:** Hiện `requireAdminToken` trong `api/index.js` chỉ kiểm tra `token.startsWith('kitten_admin_')` (rất dễ giả mạo). Đổi sang HMAC-SHA256 signed token có thời hạn (`exp`) + secret từ biến môi trường `ADMIN_TOKEN_SECRET`, ngừng chấp nhận token qua query string (`?token=`).
- [ ] **Bổ sung HTTP Security Headers** trong `vercel.json` / `server.js`:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy` (tương thích Google Fonts, VietQR, `ssrInitialData`, PayPal).
- [ ] **Chặn truy cập công khai tới `/docs/*`, `/scripts/*`, `/data/*`, `*.backup.json`** trong cả `server.js` (trước `express.static(__dirname)`) và `vercel.json`.
- [ ] **Giới hạn CORS** từ `app.use(cors())` mở toàn bộ sang allowlist (`https://www.kittencake.click`, `https://kittencake.click`, `http://localhost:3000`).
- [ ] **Thêm rate limiting & validation đầu vào** cho `/api/auth/login` (chống brute-force) và `/api/orders` (chống spam đơn).
- [ ] **Kiểm tra dữ liệu đơn hàng cá nhân (`orders`)**: Rà soát `data/content.json` và `/api/orders` để đảm bảo không lộ thông tin khách hàng (SĐT, địa chỉ) qua endpoint công khai.
- [ ] **Xử lý 2 cảnh báo `npm audit`** (1 moderate, 1 high — ghi nhận khi cài `sharp`/`esbuild`).
- [ ] **Lưu ý lưu trữ dữ liệu serverless:** Ghi nhận `api/index.js` dùng filesystem read-only trên Vercel (nếu admin sửa nội dung trên production sẽ chỉ lưu `inMemoryContent` tạm thời và mất khi cold-start). Cân nhắc chuyển DB/Storage sang Vercel Blob / Upstash Redis / Supabase nếu admin thường xuyên cập nhật trực tuyến.

### F. SEO Nâng Cao, UX & Accessibility Toàn Site
- [ ] Audit Accessibility & Mobile UX cho các trang chưa test sâu ở Đợt 1: `cart.html`, `order-tracking.html`, `post.html`, `404.html`.
- [ ] Kiểm tra hiển thị **OpenGraph / Zalo / Facebook share preview** cho `/`, `/products.html`, `/san-pham/:slug`, `/blog/:slug` (đảm bảo `og:image` dùng `.jpg`/`.png` vẫn truy cập 200).
- [ ] Audit `robots.txt` và `/sitemap.xml` (đảm bảo không index `/admin`, `/cart.html`, `/order-tracking.html` và toàn bộ URL sản phẩm/bài viết dùng slug chuẩn không redirect 301).
- [ ] Kiểm tra chỉ số **Agentic Browsing** trên PSI (hiện 0/2 – 1/2) và bổ sung structured data (`AggregateRating` nếu dữ liệu thật, `FAQPage` nếu có mục hỏi đáp).
- [ ] Kiểm tra tương phản trạng thái `:focus-visible` trên `.btn-lang-toggle` (QA lần 1 ghi nhận hơi thấp tạm thời khi focus).
- [ ] Kiểm tra lại toàn bộ chức năng đặt hàng thực tế trên Mobile (375×812): menu hamburger, thêm giỏ, tăng/giảm số lượng, mã voucher (`KITTEN10`, `FREESHIPQ7`, `DONUTLOVE`), combo Mua 5 tặng 1, thanh toán COD / VietQR / PayPal, tra cứu đơn hàng.

### G. Quy Tắc & Pitfalls Cần Nhớ Khi Làm Đợt 2
- **PowerShell 5.1:** Luôn dùng `npm.cmd` (không dùng `npm` vì `npm.ps1` bị chặn ExecutionPolicy); không dùng `&&`/`||` trực tiếp trong PowerShell.
- **Script `package.json`:** Giữ tên script `"optimize"` — **không** đổi thành `"build"` trừ khi cấu hình `outputDirectory` rõ ràng trong `vercel.json` (nếu không Vercel sẽ lỗi `No Output Directory named "public" found`).
- **Vercel `@vercel/nft`:** Mọi file tĩnh mới phục vụ qua `server.js` **bắt buộc** khai báo route `app.get` tường minh với đường dẫn **string literal** (`path.join(__dirname, 'ten-file.min.js')`), **không** dùng vòng lặp `.forEach` với biến động.
- **Cache busting:** Mỗi khi sửa `style.css` hoặc bất kỳ file `*.js` storefront nào, chạy `npm.cmd run build:assets` và **tăng query version** `?v=YYYYMMDD` trong cả 7 file HTML.
- **Social Meta:** Giữ nguyên URL `.jpg`/`.png` trong `og:image`, `twitter:image` và JSON-LD `logo`/`image`.
- **Git clean:** Không `git add .` bừa bãi nếu còn file rác chưa xử lý trong `tai-nguyen/`; luôn kiểm tra `git status --short` trước khi commit.

---

## Phần 4 — Thứ Tự Ưu Tiên Đề Xuất Cho Đợt 2

1. **Bước 1 (Audit đầu vào):** Đo lại PSI Đợt 1 + quét đầy đủ `cart.html`, `order-tracking.html`, `post.html`, `404.html` + audit `tai-nguyen/` & bảo mật.
2. **Bước 2 (Bảo mật P0):** Sửa auth admin, signed token, chặn `/docs`, `/scripts`, security headers, CORS, rate limit.
3. **Bước 3 (Hiệu năng P1):** Inline SVG sprite bỏ Font Awesome CDN, lazy-load `i18n-en.min.js`, tách `cart-page.min.js`, tách CSS theo trang / Critical CSS, tối ưu `404.html`.
4. **Bước 4 (Ảnh & Dọn repo P2):** Dọn file rác `tai-nguyen/`, bổ sung AVIF/WebP & `srcset` cho ảnh card sản phẩm.
5. **Bước 5 (Kiểm thử & Deploy):** Chạy `npm.cmd run optimize` → test cục bộ (desktop + mobile) → commit/push Vercel → xác nhận HTTP 200 & đo lại PageSpeed Insights toàn bộ URL.
