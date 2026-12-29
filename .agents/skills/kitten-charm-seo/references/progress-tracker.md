# Sổ Theo Dõi Tiến Độ & Hiện Trạng — KittenCharmSEO

> **Cập nhật lần cuối:** 29/12/2026  
> **Domain hiện tại:** `https://kitten-charm.vercel.app`  
> **Trạng thái tổng thể:** Hạ tầng SEO – AEO – GEO **hoàn tất & đã push lên `origin/main` (Vercel auto-deploy)**. Sẵn sàng chuyển sang xác minh công cụ ngoại sàn & triển khai Content 90 ngày.

---

## 1. Bảng Tiến Độ 6 Giai Đoạn (Cập nhật 29/12/2026)

| Giai đoạn | Hạng mục chính | Hoàn thành | Trạng thái |
|---|---|---:|---|
| **GĐ 0: Pháp nhân số, Domain & Đo lường** | Domain tạm, social `kittencharmvn`, GA4 E-commerce events (code); còn chờ GSC, Bing IndexNow, đổi tên GA4 | 3 / 7 | 🟡 Đang triển khai (chờ thao tác console chủ web) |
| **GĐ 1: Kỹ thuật, Crawlability & CWV** | `robots.txt` AI Bots, `/llms.txt`, Clean URLs + 301, sửa Soft 404 & `/products`, `/sitemap.xml` + `<lastmod>`, dọn 56 ảnh rác (5.88 MB), chặn `/.agents`/`/docs`/`/scripts` | 7 / 9 | 🟢 Xong code (chờ đo lại PSI & tách `i18n-en` tùy chọn) |
| **GĐ 2: On-page, Image SEO & Schema** | Meta `/products` & `/blog` & `/`, FAQ PDP + `/products`, Schema `@graph` nâng cấp, Alt AI Vision, sửa link `cat_giftset` | 7 / 8 | 🟢 Xong code (chờ Rich Results Test live) |
| **GĐ 3: Blog AEO/GEO & Content 90 ngày** | TOC tự động + heading `id`, Author Bio E-E-A-T, nâng cấp 4 bài Pillar (`art_1`–`art_4`) & xuất bản Đợt 1 gồm 4 bài P0 mới (`art_5`–`art_8`: Ngày 1, 2, 3, 18) | 3 / 4 | 🟡 Đang triển khai (**8/90 bài**; còn 82 bài theo lịch 90 ngày) |
| **GĐ 4: Local SEO, Entity, Social & Backlink** | GBP Quận 7, Social Entity Stacking (15–20 hồ sơ), Content Flywheel, Linkable Assets & Outreach | 0 / 4 | ⚪ Chưa bắt đầu (ưu tiên sau khi index sạch) |
| **GĐ 5: Vận hành định kỳ & GEO Probing** | Quét kỹ thuật 2 tuần/lần, tối ưu Top 11–20 thứ Hai hàng tuần, thử nghiệm Perplexity/ChatGPT/AI Overviews | 0 / 4 | ⚪ Bắt đầu ngay khi GSC có dữ liệu |

---

## 2. Hiện Trạng Chỉ Số Nền (Baseline — 29/12/2026)

| Hạng mục | Chỉ số / Trạng thái hiện tại | Ghi chú |
|---|---|---|
| **GSC (Domain cũ `kittencake.click`)** | 0 clicks · 8 imp · Pos 8.4 · Sitemap lỗi tìm nạp | **Cần tạo & xác minh property mới cho `https://kitten-charm.vercel.app/`** |
| **GA4 (`G-P8GQHZB1XP`)** | Tên cũ `Kitten Cake Website` · 100% Direct · 0% Organic | Code sự kiện E-commerce đã gắn xong; chờ đổi tên property & bật Key Events trên UI GA4 |
| **Clean URLs & Crawl** | 16/16 URL trong `/sitemap.xml` có `<lastmod>` | 301 từ `.html`, 404 thật cho slug sai, 410 cho `menu_*`, 403 cho `/data`, `/docs`, `/scripts`, `/.agents` |
| **AI Search Readiness (GEO)** | Đã có `/llms.txt` (cập nhật 8 bài Pillar/P0) + `robots.txt` mở 5 AI Bots | Chưa kiểm thử trích dẫn thực tế (GEO Live Probing) |
| **Blog & Topic Cluster** | 8/90 bài (`art_1`–`art_4` Pillar + `art_5`–`art_8` P0 Đợt 1: Ngày 1, 2, 3, 18) | Đủ TOC, Quick Answer 42–55 từ, ≥ 2 ảnh WebP + Alt AI Vision, External Links, Author Bio, `FAQPage` |
| **Kho ảnh `tai-nguyen/`** | Đã xóa 56 ảnh bánh/UUID thừa (giải phóng 5.88 MB) | Chỉ còn ảnh thương hiệu Kitten Charm & sản phẩm `coquette`, `nova`, `seashell`, `twin`, `velvet` |
| **PageSpeed Insights (Lab)** | Chưa đo lại sau Đợt tối ưu SEO + Đợt 1 Perf | Cần đo lại 7 mẫu URL trên `pagespeed.web.dev` sau khi Vercel deploy xong |

---

## 3. Nhật Ký Triển Khai (Changelog)

| Ngày | Commit | Tóm tắt thay đổi |
|---|---|---|
| 25–28/12/2026 | `60fb098`, `98d1533`, `2c1a0e2` | Tối ưu hiệu năng Đợt 1: nén WebP, minify CSS/JS, sửa LCP/CLS/404, tương phản WCAG AA. |
| 29/12/2026 | `af3a2e8`, `6c46a45` | Inline SVG icons (`kc-icons`), defer GA4, nâng cấp 4 bài Pillar đầu tiên, thêm `FAQPage` & `410` URL bánh cũ, lập kế hoạch Content 90 ngày. |
| 29/12/2026 | `9426f8b` | Triển khai toàn diện SEO–AEO–GEO: `robots.txt` AI Bots, `/llms.txt`, Clean URLs + 301, sửa Soft 404 & lỗi rewrite `GET /products`, nâng cấp Schema `@graph`, đồng bộ social `kittencharmvn`, TOC tự động + Author Bio + Quick Answer + ảnh WebP + External Links cho 4 bài Pillar, GA4 E-commerce events, dọn 56 ảnh thừa (5.88 MB), `build:assets`, verify **34/34 PASS**. |
| 29/12/2026 | *(commit đóng gói skill)* | Đóng gói Workspace Skill **`KittenCharmSEO`** tại `.agents/skills/kitten-charm-seo/` kèm 3 reference files, script tự động `verify-seo.js`, chặn truy cập công khai `/.agents/*`, đồng bộ checklist và xác minh live Vercel. |
| 29/12/2026 | `feat(blog)` *(đợt 1 P0)* | Xuất bản 4 bài P0 đầu tiên (`art_5`–`art_8`): *Dây chuyền chữ cái A–Z* (Ngày 1), *Quà sinh nhật bạn gái dưới 400K* (Ngày 2), *Quà Valentine 14/2 tiểu thư* (Ngày 18), *Quà sinh nhật bạn thân nữ* (Ngày 3). Đồng bộ pre-render `blog.html`, `index.html`, `llms.txt`; mở rộng `verify-seo.js` đạt **40/40 PASS** (`sitemap.xml` 16/16 URL). |

---

## 4. Đề Xuất & Khuyến Nghị Bước Tiếp Theo

### P0 — Làm ngay trong 24–48 giờ (Ngoại sàn, tác động lập chỉ mục)
1. **Xác minh Google Search Console** cho `https://kitten-charm.vercel.app/` -> nộp `/sitemap.xml` -> chạy **URL Inspection (Request Indexing)** cho `/`, `/products`, `/blog`, 5 trang `/san-pham/:slug` và 4 bài Pillar `/blog/:slug`.
2. **Đổi tên GA4 (`G-P8GQHZB1XP`)** sang `Kitten Charm Website`, đổi ngành sang *Mua sắm / Thời trang & Trang sức*, và đánh dấu Key Events: `purchase`, `begin_checkout`, `add_to_cart`, `click_contact_channel`.
3. **Xác minh Bing Webmaster Tools + IndexNow** để tăng tốc lập chỉ mục trên Bing & Microsoft Copilot.
4. **Kiểm tra live 2 công cụ chuẩn:** chạy **Google Rich Results Test** (cho `/`, `/products`, 1 PDP, 1 bài blog) và **PageSpeed Insights** (Mobile & Desktop) rồi ghi số thật vào mục 2 trên đây.

### P1 — Trong 1–2 tuần tới (Đợt 2 Content 90 ngày & đón sóng Tết / 8/3)
1. **Triển khai Đợt 2 Content 90 ngày (5–8 bài P0/mùa vụ kế tiếp):**
   - *5 tiêu chí chọn vòng cổ chữ cái đẹp* (Ngày 4)
   - *Dây chuyền chữ cái mạ vàng 18K* (Ngày 9) & *Chọn màu Gold hay Silver theo undertone da* (Ngày 10)
   - *Quà 8/3 cho bạn gái và bạn thân nữ dưới 400K* (Ngày 19 — đăng sớm 3–4 tuần trước 8/3)
   - *Cách chọn độ dài dây chuyền nữ 40+5cm* (Ngày 20)
2. **Bổ sung chuỗi Linkable Asset đầu tiên (Ngày 22–24):** Series *Ý nghĩa các chữ cái A–H, K–N, P–Z trên dây chuyền charm* (dễ chia sẻ MXH và kéo backlink tự nhiên).
3. **Tạo Google Business Profile (GBP) Quận 7:** Chuẩn hóa NAP, đăng ảnh hộp quà sao vàng thực tế có geotag và bắt đầu thu thập đánh giá 5 sao.

### P2 — Trong Tháng 2–3 (Tăng trưởng Topical Authority & Tối ưu chuyển đổi)
1. **Tối ưu hiệu năng sâu (nếu PSI Mobile < 95):** Lazy-load từ điển `i18n-en.min.js` và kiểm tra `X-Vercel-Cache: HIT` cho SSR.
2. **Social Entity Stacking & Content Flywheel:** Đồng bộ 15–20 hồ sơ mạng xã hội/web 2.0 (thêm YouTube, Pinterest, Threads, LinkedIn, Medium...) và nhúng vào `sameAs`; tái chế mỗi bài Pillar thành video ngắn TikTok/Reels.
3. **Mở rộng cụm E-E-A-T chất liệu & đón danh mục mới:** Viết cụm *thép titan mạ vàng 18K*, *xà cừ tự nhiên*, *so sánh mạ vàng 18K vs bạc S925*, *vòng tay charm*, *khuyên tai ngọc trai*, *khuyên rốn*.
4. **Cân nhắc mua tên miền riêng** (ví dụ `kittencharm.vn`) khi có doanh thu/traffic ổn định — khi đổi nhớ cập nhật đồng bộ toàn bộ canonical/sitemap/robots/llms/sameAs và 301 từ `kitten-charm.vercel.app`.
5. **Bắt đầu GEO Live Probing 2 tuần/lần** trên Perplexity AI, ChatGPT Search & Google AI Overviews với bộ 10–15 câu hỏi cốt lõi.

---

## Mẫu Cập Nhật Nhanh Sau Mỗi Phiên Làm Việc

```markdown
| YYYY-MM-DD | `<commit>` | `<tóm tắt công việc, số bài xuất bản, kết quả verify-seo.js, chỉ số mới>` |
```
