# 9 SOP AI Thực Thi & Quality Gates — KittenCharmSEO

Dùng trực tiếp các quy trình chuẩn dưới đây cho mọi tác vụ SEO – AEO – GEO của **Kitten Charm** (`https://kitten-charm.vercel.app`).

---

## SOP 01 — Nghiên cứu Từ khóa & Topic Cluster (Search Intent)
- **Input:** Chủ đề / sản phẩm mới (ví dụ: Vòng tay charm, Khuyên tai, Khuyên rốn, Quà 14/2), dữ liệu `docs/SEO_KEYWORD_MASTER.csv` và Google Trends VN.
- **Yêu cầu đầu ra:** Bảng Markdown gồm `| STT | Từ khóa | Search Intent (I/C/T/L) | Phễu (TOFU/MOFU/BOFU) | Tiêu đề SEO (≤ 60 ký tự) | Trang đích / Slug |`.
- **Ràng buộc Kitten Charm:** Kiểm tra đối chiếu `docs/SEO_KEYWORD_MASTER.csv` để **không trùng Intent** (chống Keyword Cannibalization). Ưu tiên ngách *Coquette tiểu thư × chữ cái A–Z × dưới 400k*.

## SOP 02 — Lập Dàn Ý Bài Viết SEO, AEO & GEO
- **Input:** Từ khóa chính, từ khóa phụ (LSI), SKU Kitten Charm liên quan (`kc_1`–`kc_5`).
- **Yêu cầu đầu ra:**
  1. 03 gợi ý `<h1>` dưới 65 ký tự, chứa từ khóa chính nửa đầu.
  2. Đoạn Sapo 120–150 từ theo công thức PAS/5W1H, có từ khóa chính trong 100 từ đầu.
  3. 01 khối `.post-quick-answer` dài **42–55 từ** (Inverted Pyramid).
  4. Cây `<h2>`/`<h3>` logic (3–6 `<h2>`, không nhảy bậc, ít nhất 1 bảng `<table>` hoặc danh sách `<ol>`/`<ul>`).
  5. 03–04 câu FAQ thực tế khớp với mảng `article.faqs` (xuất Schema `FAQPage`).

## SOP 03 — Viết Đoạn Văn Giật Featured Snippet Top 0 (AEO)
- **Ràng buộc bắt buộc:** Đúng **42–55 từ**.
- **Cấu trúc Inverted Pyramid:** (1) Tuyên bố định nghĩa trực diện -> (2) Cơ chế / thông số cốt lõi -> (3) Lợi ích / ứng dụng thực tế. Không dùng từ đệm sáo rỗng (*"Như chúng ta đã biết"*). Văn phong khách quan bách khoa.

## SOP 04 — Tối ưu Hình ảnh & Alt Text AI Vision
- **Tên file:** Kebab-case không dấu chứa từ khóa (ví dụ: `day-chuyen-no-coquette-chu-cai-ma-vang-18k.webp`), lưu `.webp`, dung lượng **< 150 KB** (banner < 250 KB), kích thước chuẩn `720×720` hoặc `1200px`.
- **Thẻ Alt Text:** 15–25 từ theo công thức `[Mô tả chi tiết thiết kế/vật thể] + [Chất liệu/Màu sắc/Bối cảnh Kitten Charm]`. Cấm spam từ khóa.
- **Bọc `<figure class="post-inline-figure">`:** Luôn có `width`, `height`, `loading="lazy"`, `decoding="async"` và `<figcaption>` tự nhiên.

## SOP 05 — Sinh & Nâng cấp Schema JSON-LD `@graph`
- **Kiến trúc chuẩn tại Kitten Charm:**
  - `/` (`index.html`): `JewelryStore` (`@id: ...#jewelrystore`, `sameAs` mới `kittencharmvn`, `areaServed`, `priceRange`) + `WebSite` (`SearchAction`).
  - `/products` (`products.html`): `CollectionPage` + `BreadcrumbList` + `FAQPage`.
  - `/san-pham/:slug` (`api/index.js`): `Product` (`material`, `color`, `offers.priceValidUntil`, `shippingDetails`, `hasMerchantReturnPolicy`, `seller: @id`) + `BreadcrumbList` + `FAQPage`.
  - `/blog/:slug` (`api/index.js`): `BlogPosting` (`author: Person`, `publisher: @id`, `datePublished`, `dateModified`) + `BreadcrumbList` + `FAQPage`.
- **Quy tắc:** Ngày tháng chuẩn ISO `YYYY-MM-DD`; JSON nhúng qua `safeJsonLd()` để chống phá thẻ `<script>`; nội dung `FAQPage` phải hiển thị thật trên HTML.

## SOP 06 — Kiểm định Kỹ thuật & Core Web Vitals (CWV)
- **Input:** Báo cáo Google PageSpeed Insights (Mobile & Desktop) + báo cáo GSC Indexing.
- **Ngưỡng đạt:** LCP < 2.5s (mục tiêu ≤ 2.0s), INP < 200ms, CLS < 0.1 (mục tiêu ≤ 0.02).
- **Ưu tiên xử lý:** (1) LCP ảnh hero/preload/responsive `srcset`, (2) render-blocking JS/CSS, (3) CLS thiếu `width`/`height` hoặc khung rỗng tải động, (4) `Cache-Control` & `X-Vercel-Cache: HIT`.

## SOP 07 — Outreach Backlink & Guest Post (Digital PR)
- **Chuỗi 2 email:** Email 1 (ngỏ lời, tiêu đề < 7 từ, khen 1 luận điểm cụ thể, đề xuất Win-Win bằng Linkable Asset như *bảng ý nghĩa 26 chữ cái A–Z* / *bảng chọn dây theo cổ áo*) + Email 2 (Follow-up sau 4 ngày, < 60 từ).
- **Tuân thủ:** Không mua link PBN rác; gắn đúng `rel="sponsored"` cho bài PR trả phí; biến Unlinked Brand Mention `"Kitten Charm"` thành backlink tự nhiên.

## SOP 08 — Rà soát Link Độc Hại & Tạo `disavow.txt`
- **Input:** Danh sách Referring Domains từ GSC / Ahrefs (DR, Spam Score, anchor text, ngôn ngữ).
- **Đầu ra:** Phân loại Nhóm Sạch / Nhóm Độc Hại (cờ bạc, 18+, PBN rác, Spam Score > 40%, ngôn ngữ bất thường) và xuất nội dung `disavow.txt` UTF-8 dùng `domain:ten-mien.com` kèm chú thích `#` ngày rà soát.

## SOP 09 — Local SEO & Phản Hồi Review Google Maps (GBP Quận 7)
- **Chuẩn NAP đồng nhất:** `Kitten Charm` · `Quận 7, TP. Hồ Chí Minh` · `0898575717`.
- **Phản hồi review (trong 24h):**
  - *Review 5 sao:* Cảm ơn chân thành, nhắc lại trải nghiệm/mẫu cụ thể, lồng ghép tự nhiên từ khóa địa phương (*"dây chuyền charm chữ cái tại Quận 7"*).
  - *Review 1–2 sao:* Cầu thị, không tranh cãi, mời liên hệ Zalo/Hotline `0898575717` xử lý theo chính sách đổi trả 7 ngày / đổi mới 3 tháng / bảo hành 6 tháng.
- **GBP Post:** 100 từ/tuần kèm CTA trỏ về Clean URLs (`/products` hoặc bài blog mùa vụ).

---

## Pre-Publish Quality Gate (15 Tiêu Chí Vàng Trước Khi Xuất Bản)

- [ ] **1. URL Slug:** Ngắn gọn, không dấu, kebab-case, dùng Clean URL (`/blog/<slug>` hoặc `/san-pham/<slug>`).
- [ ] **2. Thẻ H1:** Duy nhất 01 thẻ `<h1>`, chứa từ khóa chính nửa đầu, ≤ 65 ký tự.
- [ ] **3. Đoạn Sapo:** 120–150 từ đầu tiên, chứa từ khóa chính trong 100 từ đầu.
- [ ] **4. Mục lục (TOC):** Tự động sinh từ `<h2>`/`<h3>` gắn `id` duy nhất (kiểm tra hiển thị đúng cả SSR & client).
- [ ] **5. Phân cấp Heading:** Logic `H1 -> H2 -> H3`, không bỏ cóc, chứa từ khóa LSI.
- [ ] **6. Định dạng AEO:** Có 01 `.post-quick-answer` dài **42–55 từ** hoặc bảng số liệu `<table>`.
- [ ] **7. Tối ưu ảnh:** `.webp` < 150KB, tên file chuẩn SEO, 100% có Alt Text AI Vision (15–25 từ).
- [ ] **8. Kích thước ảnh:** Có tường minh `width` và `height` chặn CLS.
- [ ] **9. Internal Links:** Tối thiểu 03 liên kết nội bộ trỏ Clean URLs trong Topic Cluster & sản phẩm liên quan.
- [ ] **10. Anchor Text:** Đa dạng, mang ngữ cảnh, không lặp "xem thêm"/"bấm vào đây".
- [ ] **11. External Link:** Tối thiểu 01 liên kết nguồn uy tín (`target="_blank" rel="noopener noreferrer"`).
- [ ] **12. Meta Title & Description:** Title ≤ 60 ký tự, Description 145–155 ký tự rõ lợi ích/CTA.
- [ ] **13. Schema JSON-LD:** Đầy đủ `@graph`, hợp lệ cú pháp, `FAQPage` khớp 100% nội dung hiển thị.
- [ ] **14. Thân thiện di động:** Đọc rõ ≥ 16px, bảng cuộn ngang gọn trên 375px, không tràn khung.
- [ ] **15. RAG-Ready Review:** Dữ liệu thật, văn phong trung lập khách quan, `updatedDate` ISO mới nhất.

## Checklist Kỹ Thuật Repo Kitten Charm Trước Khi Push
- [ ] Chạy `npm.cmd run build:assets` nếu có sửa `style.css` hoặc file `*.js` storefront.
- [ ] Tăng query version `?v=YYYYMMDD` trên 8 file HTML & template `410` trong `api/index.js` nếu sửa CSS/JS.
- [ ] Chạy `node .agents/skills/kitten-charm-seo/scripts/verify-seo.js` đạt **0 FAILED**.
- [ ] Cập nhật `references/progress-tracker.md` và `docs/SEO_MASTER_ROADMAP_CHECKLIST.md`.
