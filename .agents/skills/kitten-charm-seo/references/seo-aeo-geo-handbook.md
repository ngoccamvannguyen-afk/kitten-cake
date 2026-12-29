# Cẩm Nang SEO – AEO – GEO Ánh Xạ Cho Kitten Charm

*Tổng hợp từ chương trình SEO K0826 (Học viện Kstudy) & khung tích hợp AI Search, ánh xạ trực tiếp sang cấu trúc kỹ thuật của Kitten Charm.*

## 1. Mô Hình Hợp Nhất SEO – AEO – GEO

| Tiêu chí | SEO Truyền thống | AEO (Answer Engine) | GEO (Generative Engine) |
|---|---|---|---|
| **Mục tiêu** | Top 1–10 Google/Bing | Top 0 Featured Snippet, PAA | Được ChatGPT, Perplexity, Gemini, AI Overviews trích dẫn |
| **Đơn vị xử lý** | Từ khóa & Backlink | Câu hỏi & Trả lời ngắn | Thực thể, số liệu & nguồn dẫn (`Entity`) |
| **Định dạng tại Kitten Charm** | Pillar 1.100–2.200 từ, bảng biểu, Internal Link | Hộp `.post-quick-answer` 42–55 từ + `<ol>`/`<ul>`/`<table>` + FAQ | Văn phong khách quan, thông số thật (`40+5cm`, `320k–380k`, `10–15 ngày`), `/llms.txt`, `sameAs`, Wikipedia refs |
| **Chỉ số đo** | Clicks, Impressions, Position | Featured Snippets, PAA | AI Share of Voice (`AI-SOV`), Citation Rate |

## 2. Kim Tự Tháp 4 Tầng Tối Ưu Hóa

1. **Tầng 1 — Kỹ thuật & Crawlability:** `robots.txt` (mở AI Bots, không chặn trang `noindex`), `/sitemap.xml` sạch + `<lastmod>`, `/llms.txt`, Clean URLs + 301, không Soft 404, `410` URL cũ, Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1).
2. **Tầng 2 — Ngữ nghĩa & Thực thể:** Nghiên cứu từ khóa 4 Search Intent (TOFU/MOFU/BOFU/Local), Topic Cluster (6 trụ cột P1–P6), Schema JSON-LD `@graph` (`JewelryStore`, `WebSite.SearchAction`, `CollectionPage`, `Product`, `BlogPosting` với `author: Person`, `BreadcrumbList`, `FAQPage`).
3. **Tầng 3 — Nội dung Đa giác quan & AEO/AI Vision:** Heading `H1 -> H2 -> H3` có `id` duy nhất, Mục lục tự động (`.post-toc`), Sapo 120–150 từ, Quick Answer Inverted Pyramid 42–55 từ, ảnh WebP < 150KB + Alt Text AI Vision (15–25 từ) + `width`/`height`, bài RAG-Ready độc lập ngữ cảnh.
4. **Tầng 4 — Độ tin cậy Ngoại sàn & E-E-A-T:** Backlink White-Hat (Tier 1 báo chí/Guest Post -> Tier 2 Web 2.0 -> Tier 3 Social), phòng chống Negative SEO (`disavow.txt`), Social Content Flywheel, Local SEO (GBP Quận 7, NAP đồng nhất), Social Entity Stacking (15–20 hồ sơ `sameAs`), Brand Mentions / Google Alerts.

## 3. Tóm Tắt Chuẩn 12 Chuyên Đề Kỹ Thuật

| CĐ | Chủ đề | Tiêu chuẩn áp dụng tại Kitten Charm |
|---:|---|---|
| 1 | Robots, Sitemap & Crawl/Index/Rank | Cho phép `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`; gỡ `Disallow` trên `/cart` & `/order-tracking`; `/sitemap.xml` chỉ chứa Clean URLs HTTP 200 kèm `<lastmod>`. |
| 2 | Từ khóa & Search Intent | Bám 90 từ khóa trong `docs/SEO_KEYWORD_MASTER.csv`; không trùng lặp intent (tránh Keyword Cannibalization); căn lịch mùa vụ trước 4–6 tuần (Tết, Valentine 14/2, 8/3, 20/10, sinh nhật). |
| 3 | Image SEO & AI Vision | Tên file kebab-case không dấu, định dạng `.webp` < 150KB (hero < 250KB), luôn khai báo `width`/`height`, Alt Text theo công thức `[Vật thể/Thiết kế] + [Chất liệu/Bối cảnh Kitten Charm]`. |
| 4 | Cấu trúc bài & TOC | Duy nhất 01 `<h1>`, không nhảy bậc heading, mọi `<h2>`/`<h3>` có `id` sinh tự động bởi `api/index.js` & `post.js`, `.post-toc` bật sẵn đầu bài để kích hoạt Jump Links. |
| 5 | Internal & External Link (Topic Cluster) | Mỗi bài vệ tinh trỏ về Pillar + 1–2 `/san-pham/:slug` (tối thiểu 3 internal link). Anchor text 50% ngữ cảnh, 30% thương hiệu/tự nhiên, 20% CTA (tránh lặp "xem thêm"). Tối thiểu 1 External Link uy tín. |
| 6 | Backlink an toàn & Disavow | White-hat PR, Guest Post, Linkable Assets (bảng ý nghĩa 26 chữ cái A–Z, hướng dẫn đo size theo cổ áo). Phân tầng Tier 1/2/3. Theo dõi Referring Domains & tạo `disavow.txt` nếu bị bắn link bẩn. |
| 7 | Social Signal & Content Flywheel | 1 bài blog gốc -> 1 video ngắn TikTok/Reels/Shorts + 1 Carousel/Infographic Facebook/Pinterest để kéo seed traffic và kích index nhanh. |
| 8 | Brand Mention, Local SEO & Entity | NAP đồng nhất (`Kitten Charm`, Quận 7 TP.HCM, `0898575717`); GBP danh mục `Jewelry Store` có ảnh geotag; phản hồi 100% review trong 24h; Social Entity Stacking `sameAs`. |
| 9 | Featured Snippet (Top 0) & AEO | Đoạn `.post-quick-answer` dài 42–55 từ ngay dưới Sapo; dùng `<ul>`/`<ol>` cho quy trình, `<table>` cho so sánh giá/chất liệu/size. |
| 10 | GEO & AI Citation | Mật độ thông tin thật cao (giá, chiều dài `40+5cm`, bảo hành 6 tháng, đổi mới 3 tháng, pre-order 10–15 ngày), văn phong trung lập, nguồn dẫn uy tín, `updatedDate` mới nhất. |
| 11 | Schema JSON-LD `@graph` | Liên kết chặt bằng `@id` (`#jewelrystore`, `#website`, `#product`, `#article`, `#faq`). Kiểm định 0 lỗi qua Google Rich Results Test. |
| 12 | Core Web Vitals (CWV) | LCP < 2.5s, INP < 200ms, CLS < 0.1. Preload hero, WebP responsive `srcset`, inline SVG (`kc-icons.min.js`), defer GA4 & scripts, minify CSS/JS qua `npm.cmd run build:assets`. |

## 4. Chuẩn Bài Viết RAG-Ready (Cho AI Search)

1. **Độc lập ngữ cảnh:** Mỗi mục `<h2>`/`<h3>` phải tự đủ ý, không mở đầu mơ hồ kiểu *"như đã nói ở trên"* — nêu rõ tên thương hiệu/thông số.
2. **Heading dạng câu hỏi tự nhiên:** Khớp cách người dùng hỏi Perplexity / ChatGPT / Google PAA.
3. **Mệnh đề khẳng định đầu đoạn:** Đưa kết luận/số liệu ở câu đầu, giải thích chi tiết ở các câu sau.

## 5. Hệ Sinh Thái Toolstack & KPI Tham Chiếu

| Giai đoạn | Công cụ trọng tâm | Tần suất | Mục tiêu / KPI |
|---|---|---|---|
| Nghiên cứu & Lập kế hoạch | Google Trends, AlsoAsked, Ahrefs/SEMrush (khi có) | 1 lần/tháng | Topic Cluster không trùng intent |
| Sản xuất & AEO | AnswerThePublic, AI SOP 01–05 | Khi viết bài | Đủ 15/15 Pre-Publish Quality Gate |
| Kiểm định xuất bản | `scripts/verify-seo.js`, Rich Results Test, PageSpeed Insights | Trước & sau deploy | 0 FAIL, CWV vùng Xanh (>75% T1–3, 100% T4–6) |
| Kỹ thuật & Crawl | GSC, Bing Webmaster Tools (IndexNow), Screaming Frog | 2 tuần/lần | Tỷ lệ Index > 85% (T1–3) → > 98% (T4–6) |
| Giám sát Entity & Link | Google Alerts (`"Kitten Charm"`), Ahrefs/GSC Links | Hàng tuần | Biến Unlinked Mention thành backlink |
| Đo lường hiệu suất | GSC, GA4 (`G-P8GQHZB1XP`) | Thứ Hai hàng tuần | Organic Clicks +20–35%/tháng, có Key Events |
| Đánh giá GEO | Perplexity AI, ChatGPT Search, Google AI Overviews | 2 tuần/lần | ≥ 5 trích dẫn (T1–3) → ≥ 30 trích dẫn (T4–6) |
