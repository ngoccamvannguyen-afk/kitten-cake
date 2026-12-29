---
name: kitten-charm-seo
description: >-
  KittenCharmSEO is the project-wide SEO, AEO (Answer Engine Optimization), and
  GEO (Generative Engine Optimization) operating skill for the Kitten Charm
  jewelry website. Use this skill whenever auditing technical SEO, managing
  robots.txt/sitemap.xml/llms.txt/Schema JSON-LD, drafting or upgrading blog
  articles from the 90-day content plan, optimizing images/alt text/TOC/GA4
  tracking, updating progress and current metrics, or recommending next SEO
  steps for Kitten Charm.
---

# KittenCharmSEO

Skill vận hành chuẩn (SOP) xuyên suốt dự án SEO – AEO – GEO cho website trang sức **Kitten Charm**.

## 1. Ngữ Cảnh Cố Định Dự Án

- **Thương hiệu:** Kitten Charm — Trang sức & phụ kiện phong cách **Coquette tiểu thư**, cá nhân hóa theo chữ cái A–Z.
- **Domain chính thức (tạm thời):** `https://kitten-charm.vercel.app` (chốt 1 domain duy nhất; chuyển đổi đồng bộ `canonical`, `og:url`, `robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD khi gắn tên miền riêng).
- **Kênh mạng xã hội chuẩn (`sameAs`):**
  - Facebook: `https://www.facebook.com/kittencharmvn/` (Messenger: `https://m.me/kittencharmvn`)
  - Instagram: `https://instagram.com/kittencharmvn`
  - TikTok: `https://tiktok.com/@kittencharmvn`
- **Liên hệ hiện tại:** Quận 7, TP. Hồ Chí Minh · Hotline/Zalo: `0898575717` · Email: `kittencake7dis@gmail.com` *(giữ nguyên cho tới khi chủ web cung cấp email/địa chỉ mới — không tự bịa)*.
- **5 SKU chủ lực (`320.000đ – 380.000đ`, Pre-order 10–15 ngày, dây `40+5cm`, 2 màu Gold/Silver, 26 chữ cái A–Z):**
  1. `kc_1` — `/san-pham/coquette-letter-edit` (`340.000đ`)
  2. `kc_2` — `/san-pham/nova-oval-initial` (`360.000đ`)
  3. `kc_3` — `/san-pham/seashell-whisper` (`320.000đ`)
  4. `kc_4` — `/san-pham/twin-charm-duo` (`350.000đ`)
  5. `kc_5` — `/san-pham/velvet-heart-letter` (`380.000đ`)
- **Kiến trúc kỹ thuật:** Vercel + Express (`server.js` + `api/index.js` SSR cho `/san-pham/:slug`, `/blog/:slug`, `/sitemap.xml`) + `data/content.json` + Clean URLs (`/`, `/products`, `/blog`, `/cart`, `/order-tracking`, 301 từ `.html`).
- **Quy tắc & Pitfalls bắt buộc:**
  - **PowerShell 5.1:** Luôn dùng `npm.cmd` (không dùng `npm`), dùng `;` thay cho `&&`/`||`.
  - **Vercel `@vercel/nft`:** Mọi route tĩnh mới trong `server.js` bắt buộc dùng đường dẫn **string literal** (`path.join(__dirname, 'ten-file')`).
  - **Middleware `/products`:** Không được để `api/index.js` rewrite `GET /products` thành `/api/products` (đã có guard `isCatalogHtmlPage`).
  - **Cache busting:** Mỗi khi sửa `style.css` hoặc file `*.js` storefront, chạy `npm.cmd run build:assets` và tăng `?v=YYYYMMDD` trên cả 8 file HTML storefront + template `410` trong `api/index.js`.
  - **`robots.txt` vs `noindex`:** Tuyệt đối **không** `Disallow` các trang có thẻ `<meta name="robots" content="noindex">` (`/cart`, `/order-tracking`).
  - **Thư mục riêng tư:** Giữ chặn HTTP `403` cho `/data/*`, `/docs/*`, `/scripts/*`, `/.agents/*` trong cả `vercel.json` và `server.js`.
  - **Không bịa số liệu:** Chỉ ghi nhận Search Volume, GA4, GSC, PageSpeed, AI Citation khi có dữ liệu thực đo; không tự chế thông tin khách hàng/đánh giá/số nhà.

## 2. Tài Liệu Tham Chiếu & Công Cụ Kèm Theo

Đọc đúng file cần thiết (Progressive Disclosure) thay vì nạp toàn bộ vào ngữ cảnh:

- **Khung tri thức 12 chuyên đề & KPI:** [seo-aeo-geo-handbook.md](./references/seo-aeo-geo-handbook.md)
- **9 SOP AI Prompt Master & Quality Gate 15 điểm:** [ai-sops-and-quality-gates.md](./references/ai-sops-and-quality-gates.md)
- **Sổ theo dõi tiến độ, hiện trạng & đề xuất tiếp theo:** [progress-tracker.md](./references/progress-tracker.md)
- **Script kiểm định tự động toàn site:** [verify-seo.js](./scripts/verify-seo.js)
- **Tài liệu dự án gốc:**
  - `docs/SEO_MASTER_ROADMAP_CHECKLIST.md`
  - `docs/SEO_KEYWORD_AND_90DAY_CONTENT_PLAN.md`
  - `docs/SEO_KEYWORD_MASTER.csv`
  - `docs/SEO_90DAY_CONTENT_CALENDAR.csv`
  - `docs/PERFORMANCE_AND_AUDIT_PLAN.md`

## 3. Giao Thức Vận Hành 5 Bước Bắt Buộc Mỗi Phiên

Mỗi khi thực hiện bất kỳ tác vụ SEO nào cho Kitten Charm, tuân thủ đúng 5 bước sau:

1. **Nạp hiện trạng:** Đọc [progress-tracker.md](./references/progress-tracker.md) và `docs/SEO_MASTER_ROADMAP_CHECKLIST.md` để nắm chính xác việc đã xong, chỉ số nền, và ưu tiên hiện tại.
2. **Thực thi theo chuẩn:** Áp dụng đúng SOP trong [ai-sops-and-quality-gates.md](./references/ai-sops-and-quality-gates.md) và tiêu chuẩn kỹ thuật/nội dung trong [seo-aeo-geo-handbook.md](./references/seo-aeo-geo-handbook.md). Mọi bài blog mới bắt buộc đạt **15/15 Pre-Publish Quality Gate** (Clean URLs, TOC/heading `id`, Quick Answer 42–55 từ, ≥ 2 ảnh WebP Alt chuẩn AI Vision, ≥ 1 External Link uy tín, internal link trong Topic Cluster, FAQ khớp Schema `FAQPage`, `updatedDate` ISO).
3. **Build & Kiểm định tự động:**
   - Nếu có sửa `style.css` hoặc file `*.js` storefront: chạy `npm.cmd run build:assets` và tăng `?v=...`.
   - Chạy kiểm định:
     ```powershell
     node .agents/skills/kitten-charm-seo/scripts/verify-seo.js
     ```
   - Xác nhận kết quả **0 FAILED** trước khi báo hoàn thành hoặc push.
4. **Cập nhật sổ tiến độ:** Luôn cập nhật trạng thái `[x]`, chỉ số đo mới nhất (nếu có), ngày cập nhật và dòng changelog vào cả [progress-tracker.md](./references/progress-tracker.md) lẫn `docs/SEO_MASTER_ROADMAP_CHECKLIST.md`.
5. **Khuyến nghị bước tiếp theo:** Kết thúc mọi báo cáo bằng mục **Đề xuất & Khuyến nghị Bước Tiếp Theo** chia rõ **P0** (khẩn cấp / tác động ngay), **P1** (tăng trưởng ngắn hạn & mùa vụ Tết/Valentine/8/3) và **P2** (dài hạn / danh mục mới & backlink).
