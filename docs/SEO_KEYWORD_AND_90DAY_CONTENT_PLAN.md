# Bộ Nghiên Cứu Từ Khóa, Chiến Lược Triển Khai SEO & Kế Hoạch Content 90 Ngày — Kitten Charm

> **Thương hiệu:** **Kitten Charm** — Trang sức & phụ kiện phong cách **Coquette tiểu thư**, cá nhân hóa theo chữ cái A–Z  
> **Phân khúc giá:** `320.000đ – 380.000đ` (Pre-order 10–15 ngày, tặng kèm hộp quà sao vàng + túi chống oxy hóa)  
> **Khách hàng mục tiêu:** Nữ 16–35 tuổi yêu thẩm mỹ ngọt ngào/tiểu thư, và người mua quà sinh nhật cho bạn gái/bạn thân nữ/người yêu  
> **Khu vực trọng tâm:** TP. Hồ Chí Minh (Boutique Quận 7, freeship Q7 từ 500k) & Toàn quốc (freeship từ 990k)  
> **Ngày lập kế hoạch:** 29/12/2026  
> **Nguồn dữ liệu thực tế:** Google Search Console (`kittencake.click`), Google Analytics 4 (`G-P8GQHZB1XP`), Google Trends Việt Nam (28/12/2025 – 27/12/2026), khảo sát trực tiếp 4 đối thủ Việt Nam (`Cara Luna`, `Gix Jewel`, `Dot Dot Gem`, `Drama Queen`) và thông số sản phẩm nội bộ (`data/content.json`).  
> **Lưu ý minh bạch về Search Volume:** Tài khoản Google Ads mới (`805-927-7074`) đang yêu cầu hoàn tất xác nhận thanh toán trước khi mở Google Keyword Planner; theo lựa chọn của chủ website, tài liệu này **không bịa con số Search Volume**. Cột nhu cầu sử dụng **điểm Google Trends thực tế tại Việt Nam** kết hợp **phân tầng nhu cầu ước tính** (`Rất cao` / `Cao` / `Trung bình` / `Ngách chuyển đổi cao`).

---

## PHẦN 1 — Chẩn Đoán GSC, GA4, Google Trends & Phân Tích Đối Thủ

### 1.1. Hiện trạng Google Search Console (GSC) & Google Analytics 4 (GA4) (đo ngày 29/12/2026)

| Hệ thống | Chỉ số / Thuộc tính hiện tại | Giá trị ghi nhận | Chẩn đoán & Ý nghĩa SEO |
|---|---|---|---|
| **GSC** | Thuộc tính đã xác minh | `https://www.kittencake.click/` (Tiền tố URL) | Chưa có thuộc tính GSC cho `kitten-charm.vercel.app` hoặc `kittencharm.vercel.app`. |
| **GSC** | Hiệu suất (3 & 16 tháng) | `0` clicks · `8` impressions · `0%` CTR · Vị trí TB `8,4` | Website mới chỉ bắt đầu được Google quét từ 27/12/2026, chưa có traffic tự nhiên. |
| **GSC** | Truy vấn hiển thị duy nhất | `bánh donut quận 7` (`2` impressions, pos `10,0`) | Google vẫn còn **ngữ cảnh thương hiệu cũ (tiệm bánh Kitten Cake)**, chưa nhận diện ngành trang sức. |
| **GSC** | Top trang hiển thị | `/` (`4` imp), `/product.html?id=menu_3` (`2`), `/product.html?id=menu_4` (`2`) | Các URL sản phẩm bánh cũ còn tồn đọng trong chỉ mục/SERP snippet. |
| **GSC** | Trạng thái Sitemap (`/sitemap.xml`) | **`Không thể tìm nạp`** (`0` trang khám phá, gửi 28/12/2026) | Cần kiểm tra xung đột domain/canonical và gửi lại sitemap đúng domain chuẩn. |
| **GSC** | Lập chỉ mục & Rich Results | Đang xử lý; HTTPS `7` hợp lệ; Product/Merchant/Breadcrumb `1` hợp lệ | Hạ tầng schema cơ bản đã hoạt động, đủ nền tảng để mở rộng cho blog & 5 SKU mới. |
| **GA4** | Property & Ngành khai báo | `Kitten Cake Website` (`571813163` / `G-P8GQHZB1XP`) — *Thực phẩm & đồ uống* | Tên thuộc tính & ngành nghề chưa đổi sang Thời trang/Trang sức (**làm sai lệch benchmark**). |
| **GA4** | Tổng quan 28 ngày (1–28/12/2026) | `3` users · `4` sessions · `53` views · Tương tác TB `5p11s`/phiên | Mức độ đọc trang SP tốt nhưng quy mô traffic cực nhỏ (100% đến từ TP.HCM). |
| **GA4** | Nguồn lưu lượng (Acquisition) | `100%` **Direct** · **`0%` Organic Search** | Kênh SEO chưa mang lại lượt truy cập nào; blog gần như chưa được khai thác. |
| **GA4** | Top trang SP & Blog | `/san-pham/coquette-letter-edit` (`7` views, `6p24s`), `/san-pham/velvet-heart-letter` (`7` views, `1p20s`), `/blog.html` (`1` view, **`0s`**) | Hai mẫu chủ lực tạo sự quan tâm cao, nhưng **Blog hiện tại mỏng nội dung (4 bài ~120–180 từ)** nên người dùng thoát ngay. |
| **GA4** | Sự kiện (Events) & Chuyển đổi | `118` events (`page_view`: 53, `scroll`: 11, `form_start`: 3) · **`0` Key Events** | Chưa cấu hình sự kiện chuyển đổi thương mại điện tử (`view_item`, `add_to_cart`, `begin_checkout`, `purchase`). |

#### 5 lỗi kỹ thuật / SEO P0 cần xử lý NGAY (Tuần 1 song song khi đăng bài)
1. **Thống nhất 1 domain chính & Canonical duy nhất:** Hiện có 3 domain xung đột: `www.kittencake.click` (GSC & GA4), `kittencharm.vercel.app` (canonical trong `index.html`) và `kitten-charm.vercel.app` (`robots.txt`). Hãy chốt **1 domain chính thức** (khuyến nghị mua/dùng `kittencharm.vn` hoặc dùng cố định 1 tên miền chính), redirect 301 các domain phụ về domain chính và đồng bộ `canonical`, `og:url`, `robots.txt`, `sitemap.xml`, JSON-LD.
2. **Làm sạch tín hiệu cũ "bánh donut" trên GSC & GA4:** Redirect 301 hoặc trả HTTP `410 Gone` cho URL bánh cũ (`/product.html?id=menu_3`, `menu_4`...); đổi tên GA4 thành **`Kitten Charm Website`** và chuyển ngành sang **Mua sắm / Thời trang & Trang sức**.
3. **Nộp lại Sitemap & yêu cầu lập chỉ mục (URL Inspection):** Sau khi đồng bộ domain, gửi lại `/sitemap.xml` mới bao gồm trang chủ, `/products.html`, 5 URL `/san-pham/<slug>`, `/blog.html` và toàn bộ URL `/blog/<slug>`.
4. **Cài Key Events GA4 chuẩn E-commerce:** Thiết lập theo dõi `view_item`, `select_letter`, `add_to_cart`, `begin_checkout`, `purchase`, `click_messenger_zalo` và `blog_to_product_click` để đo trực tiếp bài blog nào mang đơn hàng.
5. **Xử lý 4 bài Thin Content hiện có (`art_1`–`art_4`):** 4 bài hiện có trong `data/content.json` mới dài ~120–180 từ — nâng cấp thành 4 bài Pillar **1.500–2.200 từ** ngay trong Tháng 1 thay vì xóa URL.

---

### 1.2. Dữ liệu Google Trends Việt Nam (28/12/2025 – 27/12/2026)

| Nhóm | Từ khóa đo trên Google Trends (VN) | Điểm TB (53 tuần) | Đỉnh & Mùa vụ nổi bật | Tiểu vùng mạnh nhất | Truy vấn & Chủ đề liên quan nổi bật (Top / Rising) |
|---|---|---:|---|---|---|
| C | `quà sinh nhật cho nữ` | **53,6** | Đỉnh **100** (01/11), **94** (20/09), **91** (04/10), **87** (08/11), **77** (19/04) | HCM (100), Ninh Bình (100), Long An (82), Đồng Nai (78), HN (64) | Top: `quà tặng sinh nhật cho nữ` (100), `quà sinh nhật cho bạn thân nữ` (20), `mua quà sinh nhật cho nữ` (19). Rising: `mua quà sinh nhật cho nữ` (+40%), `gợi ý quà sinh nhật cho nữ` (+40%). |
| D | `vòng tay charm` | **27,9** | Đỉnh **100** (08/02 Valentine & 01/03 cận 8/3), **81** (22/11), **76** (11/10 cận 20/10) | HCM (100), BR-VT (88), Khánh Hòa (88), HN (88), Bình Dương (70) | Top: `vòng tay vàng` (100), `pnj` (58), `pandora` (47), `vòng tay pandora` (45). |
| A | `coquette` | **21,1** | Đỉnh **100** (15/02 Valentine), **86** (08/02), đỉnh phụ **33** (19/07) | Toàn quốc | Top: `icon`/`kí tự coquette` (98–100), `coquette là gì` (39), `style coquette` (36), `dark coquette` (10). Rising: `coquette decor` (+250%), `coquette core` (+150%), `coquette meaning` (+130%). **Cảnh báo:** Phần lớn traffic thô tìm emoji/ký tự → cần bài phân biệt thẩm mỹ để lọc khách hàng thời trang. |
| C | `dây chuyền bạc nữ` | **13,5** | Đỉnh **60** (01/03 cận 8/3), **43** (08/02), **37** (15/11), **36** (18/10) | HN (100), HCM (86), Hải Phòng (72), Bình Dương (68), Đà Nẵng (54) | Top: nhóm thương hiệu `pnj` (94–100), `dây chuyền vàng nữ` (85), `giá dây chuyền bạc nữ` (69), `dây chuyền bạc nữ sợi nhỏ` (8). |
| C | `vòng cổ ngọc trai` | **2,9** | Đỉnh **34** (04/01), **32** (27/12), **28** (23/08) | Hà Nam (100), HN (72), HCM (55) | Top/Rising: `vòng cổ ngọc trai pnj` (+50%). |
| D | `phong cách tiểu thư` | **1,9** | Bùng nổ cuối T12: **19** (13/12) → **31** (20/12) → **52** (27/12) | HN (100), HCM (71), Hải Dương (14) | Nhu cầu tăng mạnh mùa lễ hội / sắm đồ diện Tết. |
| B | `vòng cổ chữ cái` | — (nổi T12) | Đỉnh **100** (20/12), **69** (27/12) | TP.HCM (100) | Vượt `dây chuyền nơ` (đỉnh 23) và `dây chuyền chữ cái` trong cùng đợt T12. |
| B | `quà sinh nhật bạn thân nữ` | — (nổi T12) | **44** (13/12) → **46** (20/12) → **49** (27/12) | Toàn quốc | Top: `quà sinh nhật cho bạn thân nữ` (100), `tặng quà sinh nhật gì cho bạn thân nữ` (48). |
| A | `quà tặng sinh nhật bạn gái` | — (đỉnh T10) | Đỉnh **100** (11/10 cận 20/10), **42** (20/12) | Toàn quốc | Top: `tặng quà sinh nhật cho bạn gái` (100), `tặng quà sinh nhật gì cho bạn thân nữ` (10). |
| A | `dây chuyền charm` | — (đỉnh T11) | Đỉnh **100** (08/11), **21** (20/12) | HCM (100), HN (60) | Chủ đề Rising: `Bạc` (**+130%**), `Vàng` (**+60%**). |
| B | `dây chuyền nơ` | — (nổi T12) | **13** (13/12) → đỉnh **23** (20/12) | Toàn quốc | Ngách đẹp, ít cạnh tranh trực tiếp ở phân khúc kèm chữ cái A–Z. |
| C/D | `khuyên tai ngọc trai`, `dây chuyền khắc tên` | **0,2** | Nhích lên cuối T12 (`8` và `6`) | HN (100), HCM (100 cho khắc tên) | Đúng thời điểm gieo nội dung đón sóng Q1/2027. |

#### Bản đồ mùa vụ 12 tháng để căn lịch xuất bản (Lead time SEO 4–6 tuần)
- **Tháng 1 – đầu Tháng 2 (Ngay bây giờ — Ngày 1–30 của kế hoạch):** Đón sóng **Tết & Đồ tiểu thư**, **Valentine 14/2** (`coquette` đỉnh T2, `vòng tay charm` đỉnh T2, `dây chuyền bạc nữ` tăng vọt) và **Quốc tế Phụ nữ 8/3** (đỉnh 60–100 đầu T3).
- **Tháng 3 – Tháng 6:** Nuôi nội dung evergreen (`phối đồ coquette`, `bảo quản`, `chất liệu xà cừ`, `so sánh`, `quà sinh nhật theo độ tuổi & tháng sinh`).
- **Tháng 7:** Đỉnh phụ mùa hè của `coquette` (**33**) & du lịch biển (đẩy `Seashell Whisper` xà cừ vỏ sò).
- **Tháng 9 – Tháng 11:** Siêu cao điểm **Quà sinh nhật cho nữ (87–100)** & **20/10** & **Black Friday / 11.11**.
- **Tháng 12:** Bùng nổ `phong cách tiểu thư` (**52**), `vòng cổ chữ cái` (**100**), `dây chuyền nơ`, Noel & sắm Tết.

---

### 1.3. Phân tích 4 Đối thủ trực tiếp tại Việt Nam (Khảo sát 29/12/2026)

| Đối thủ | Định vị & Chất liệu | Giá dòng Chữ cái / Charm | Điểm mạnh SEO & Nội dung | Lỗ hổng & Cơ hội cho Kitten Charm |
|---|---|---|---|---|
| **Cara Luna** (`caraluna.vn`) | Bạc 925 tinh nhã, 5 showroom lớn | Charm **790k – 2.69Mđ** (dây/lắc charm bạc 1.19M–1.59Mđ); **không có chữ cái A–Z** | Điều hướng danh mục rõ ràng; blog `/tin-tuc` đều đặn đánh mạnh từ khóa quà tặng & lời chúc sinh nhật/8/3 | Giá cao gấp 3–4 lần Kitten Charm; bỏ trống phân khúc HSSV/quà dưới 400k, chữ cái A–Z & thẩm mỹ **coquette tiểu thư**. |
| **Gix Jewel** (`gixjewel.com`) | Chế tác vàng 10K–18K & bạc S925 theo yêu cầu (TP.HCM) | Dây chuyền chữ/khắc tên **1.52M – 1.9Mđ+** | URL danh mục SEO rất chuẩn; blog cực dày (**80 trang bài viết**) + hướng dẫn đo size | Định vị kim hoàn/nhẫn cưới truyền thống, thiếu chất Gen Z nữ tính; đặt custom giá cao, phải chờ báo giá. |
| **Dot Dot Gem** (`dotdotgem.com`) | Vàng nguyên khối 10K/14K/18K thủ công (4 cửa hàng) | Mặt dây chữ cái **1.01M – 2.11Mđ** (chưa kèm dây); charm **800k – 4.31Mđ** | **Best practice:** menu **Quà tặng theo ngân sách & đối tượng**; blog lifestyle/editorial đẹp | Phân khúc cận xa xỉ, ngoài tầm chi tiêu phổ thông cho quà sinh nhật bạn thân/bạn gái 16–25 tuổi; gặp một số lỗi Liquid template. |
| **Drama Queen** (`dramaqueen.vn`) | **Mạ vàng 18K** phong cách coastal/resort chic *(gần chất liệu nhất)* | `Small/Large Initial Necklace` **450k** (giá gốc 550k); Set combo 400k–2.5Mđ | Đưa **`Dây Chuyền Chữ Cái`** lên menu cấp 1 | Chỉ có 2 mẫu chữ trơn tối giản, không có charm nơ/xà cừ/tim hồng; **bỏ trống hoàn toàn SEO Blog (`/blog` 404, `/tin-tuc` rỗng)**. |

#### 3 "Đại dương xanh" SEO Kitten Charm có thể chiếm lĩnh trong 90 ngày
1. **Quà sinh nhật cá nhân hóa giá mềm `300k–400k` trọn bộ hộp quà sao vàng:** Cả 3 ông lớn (Cara Luna, Gix, Dot Dot Gem) đều đứng ở vùng `1M–4M+`, còn Drama Queen không có blog.
2. **Giao điểm `Coquette tiểu thư` × `Dây chuyền chữ cái A–Z`:** Không đối thủ nào sở hữu đồng thời cụm từ khóa *coquette / nơ / xà cừ / tim hồng* + *chữ cái cá nhân hóa*.
3. **Thắng bằng Content Hub & Topical Authority:** Xây dựng ngay cụm bài 90 ngày chuẩn E-E-A-T để vượt mặt Drama Queen và cạnh tranh từ khóa ngách dài (long-tail) với Cara Luna & Gix Jewel.

---

## PHẦN 2 — Bảng Master Từ Khóa SEO (90 Từ Khóa Chính & Bộ Từ Khóa Phụ)

> **Quy ước Search Intent:**
> - **I (Informational):** Tìm hiểu kiến thức, xu hướng, ý nghĩa, cách phối đồ, bảo quản.
> - **C (Commercial Investigation):** So sánh, chọn mẫu, review, gợi ý danh sách trước khi mua.
> - **T (Transactional):** Có ý định mua sắm, tìm nơi bán, ưu đãi, đặt hàng ngay.
> - **L (Local):** Tìm cửa hàng/giao nhanh tại TP.HCM, Quận 7.

| STT | Trụ cột | Từ khóa chính | Bộ từ khóa phụ (LSI / Long-tail) | Search Intent | Tín hiệu Trends / Nhu cầu ước tính | Độ cạnh tranh | Ưu tiên | Trang đích / Ngày |
|---:|---|---|---|---|---|---|---|---|
| 1 | P2: Chữ cái A–Z | dây chuyền chữ cái A-Z | dây chuyền chữ cái theo tên, mặt dây chuyền chữ cái đính đá, vòng cổ initial đẹp, charm chữ cái mạ vàng | C / T | `vòng cổ chữ cái` đỉnh 100 T12 (HCM 100) — **Cao** | Trung bình | P0 | Blog Pillar + `/products.html` (Ngày 1) |
| 2 | P1: Quà sinh nhật | quà sinh nhật cho bạn gái dưới 400k | quà tặng sinh nhật bạn gái ý nghĩa, quà sinh nhật cho người yêu giá mềm, mua quà sinh nhật cho nữ, hộp quà sinh nhật nữ | C / T | `quà sinh nhật cho nữ` TB 53.6, đỉnh 100 — **Rất cao** | Trung bình | P0 | Blog Pillar + `/products.html` (Ngày 2) |
| 3 | P1: Quà sinh nhật | quà sinh nhật cho bạn thân nữ | tặng quà sinh nhật gì cho bạn thân nữ, quà sinh nhật ý nghĩa cho bestie, quà tặng bạn thân nữ dưới 500k, quà cá nhân hóa tặng bạn | C / T | `quà sinh nhật bạn thân nữ` đỉnh 49 T12 — **Cao** | Trung bình | P0 | Blog + `Twin Charm Duo` (Ngày 3) |
| 4 | P2: Chữ cái A–Z | vòng cổ chữ cái đẹp | vòng cổ chữ cái nữ sang chảnh, dây chuyền chữ cái phong cách tiểu thư, vòng cổ chữ cái mạ vàng 18k, dây chuyền tên viết tắt | C / T | `vòng cổ chữ cái` đỉnh 100 T12 — **Cao** | Thấp–TB | P0 | Blog + `Coquette Letter Edit` (Ngày 4) |
| 5 | P4: Chất liệu & Bảo quản | cách bảo quản dây chuyền mạ vàng 18k | bảo quản trang sức mạ vàng không xỉn màu, đeo trang sức mạ vàng có tắm được không, mẹo giữ màu dây chuyền titan, cách cất giữ trang sức | I | Dựa trên `dây chuyền charm` Rising: `Vàng +60%` — **Cao** | Trung bình | P0 | Nâng cấp `art_3` (Ngày 5) |
| 6 | P2: Chữ cái A–Z | ý nghĩa dây chuyền chữ cái | tặng dây chuyền chữ cái có ý nghĩa gì, vì sao nên tặng trang sức cá nhân hóa, charm chữ cái và xà cừ, quà tặng mang dấu ấn riêng | I / C | Ngách gắn `dây chuyền chữ cái` & quà tặng — **Trung bình** | Thấp | P0 | Nâng cấp `art_2` (Ngày 6) |
| 7 | P3: Coquette & Phối đồ | phối layer dây chuyền charm chữ cái | cách đeo dây chuyền layer đẹp, phối choker ngọc trai với dây chuyền chữ, quy tắc đeo vòng cổ 2 tầng, phối dây chuyền kiểu tiểu thư | I / C | Gắn `coquette` (TB 21.1) — **Trung bình** | Thấp | P0 | Nâng cấp `art_1` (Ngày 7) |
| 8 | P5: Local & Chuyển đổi | ưu đãi mua dây chuyền charm Kitten Charm | mã giảm giá Kitten Charm, mua 2 dây chuyền giảm 10%, hộp quà sao vàng Kitten Charm, trang sức charm quận 7 | T | Branded / BOFU chuyển đổi cao — **Ngách** | Rất thấp | P0 | Nâng cấp `art_4` (Ngày 8) |
| 9 | P2: Chữ cái A–Z | dây chuyền chữ cái mạ vàng 18k | dây chuyền mạ vàng thật bền màu, initial necklace gold 18k, vòng cổ chữ cái màu vàng sang chảnh, dây chuyền chữ cái giá bao nhiêu | C / T | `dây chuyền charm` Rising `Vàng +60%` — **Cao** | Trung bình | P0 | Blog + `Nova Oval Initial` (Ngày 9) |
| 10 | P2: Chữ cái A–Z | chọn màu dây chuyền gold hay silver | nên đeo dây chuyền vàng hay bạc, chọn màu trang sức theo tone da, dây chuyền vàng hợp da gì, dây chuyền bạc hợp da nào | I / C | Gắn `Bạc +130%`, `Vàng +60%` — **Cao** | Trung bình | P0 | Blog + 5 SKU (Ngày 10) |
| 11 | P1: Quà sinh nhật | tặng dây chuyền cho bạn gái có ý nghĩa gì | ý nghĩa tặng dây chuyền sinh nhật, có nên tặng dây chuyền cho người yêu, tặng dây chuyền trái tim có ý nghĩa gì, thông điệp quà trang sức | I / C | Evergreens chuyển đổi quà tặng cao — **Cao** | Cao | P1 | Blog + `Velvet Heart Letter` (Ngày 11) |
| 12 | P1: Quà sinh nhật | quà tặng sinh nhật cho người yêu nữ tinh tế | quà sinh nhật cho bạn gái mới quen, quà sinh nhật ghi điểm với bạn gái, cách chọn quà sinh nhật đúng gu nàng, hộp quà trang sức nữ | C / T | `quà tặng sinh nhật bạn gái` đỉnh 100 T10 — **Cao** | Trung bình | P0 | Blog + Gift Box (Ngày 12) |
| 13 | P2: Chữ cái A–Z | dây chuyền nơ coquette | dây chuyền nơ đính đá, vòng cổ charm nơ tiểu thư, dây chuyền nơ kết hợp chữ cái, phụ kiện nơ nữ tính | C / T | `dây chuyền nơ` đỉnh 23 T12 — **Trung bình** | Thấp | P0 | Blog + `Coquette Letter Edit` (Ngày 13) |
| 14 | P2: Chữ cái A–Z | dây chuyền mặt xà cừ ánh ngọc | dây chuyền xà cừ tự nhiên, vòng cổ vỏ trai bướm trắng, mặt dây chuyền mother of pearl, trang sức ánh ngọc sang chảnh | C / T | Ngách sản phẩm độc đáo — **Ngách chuyển đổi cao** | Rất thấp | P0 | Blog + `Nova` & `Seashell` (Ngày 14) |
| 15 | P2: Chữ cái A–Z | dây chuyền trái tim pha lê hồng | dây chuyền tim hồng đính đá, vòng cổ trái tim tiểu thư, dây chuyền halo trái tim, mặt dây chuyền pha lê hồng ngọt ngào | C / T | Đánh trúng best-seller `Velvet Heart` — **Trung bình** | Thấp | P0 | Blog + `Velvet Heart Letter` (Ngày 15) |
| 16 | P1: Quà sinh nhật | gợi ý quà sinh nhật cho nữ dưới 350k | quà sinh nhật nữ giá học sinh sinh viên, quà sinh nhật nữ 300k ý nghĩa, mua quà sinh nhật nữ dưới 400k, quà tặng có hộp đẹp | C / T | `gợi ý quà sinh nhật cho nữ` Rising **+40%** — **Cao** | Thấp–TB | P0 | Blog + `Seashell Whisper` (Ngày 16) |
| 17 | P2: Chữ cái A–Z | dây chuyền đôi bạn thân charm chữ | dây chuyền bestie chữ cái, vòng cổ đôi bạn thân nữ, dây chuyền tặng hội bạn thân, mua 2 dây chuyền giảm giá | C / T | Khai thác combo 2 giảm 10% — **Trung bình** | Thấp | P0 | Blog + `Twin Charm Duo` (Ngày 17) |
| 18 | P1: Quà sinh nhật | quà valentine cho bạn gái phong cách tiểu thư | quà 14/2 ý nghĩa cho bạn gái, tặng dây chuyền ngày valentine, quà valentine dưới 500k cho nữ, hộp quà valentine ngọt ngào | C / T | Đón đỉnh `coquette` (100) & `vòng tay charm` (100) T2 — **Rất cao** | Cao | P0 | Blog mùa vụ T1–T2 (Ngày 18) |
| 19 | P1: Quà sinh nhật | quà 8/3 cho bạn gái và bạn thân nữ | quà quốc tế phụ nữ dưới 400k, tặng dây chuyền ngày 8/3, gợi ý quà 8/3 tinh tế cho nàng, mua quà 8/3 giao nhanh TP.HCM | C / T | Đón đỉnh `dây chuyền bạc nữ` (60) & `vòng tay charm` (100) đầu T3 — **Rất cao** | Cao | P0 | Blog mùa vụ T2–T3 (Ngày 19) |
| 20 | P2: Chữ cái A–Z | cách chọn độ dài dây chuyền nữ 40+5cm | kích thước dây chuyền nữ chuẩn, dây chuyền 40cm dài đến đâu, dây chuyền nằm ngay xương quai xanh, bảng đo size dây chuyền | I / C | Truy vấn kỹ thuật trước khi mua — **Trung bình** | Thấp | P1 | Blog + Schema FAQ (Ngày 20) |
| 21 | P1: Quà sinh nhật | quà sinh nhật cá nhân hóa cho nữ | trang sức cá nhân hóa theo tên, quà tặng độc nhất cho bạn gái, quà sinh nhật theo chữ cái đầu, quà tặng ý nghĩa không đụng hàng | C / T | Đánh đúng USP cốt lõi Kitten Charm — **Trung bình** | Thấp–TB | P0 | Blog Pillar (Ngày 21) |
| 22 | P2: Chữ cái A–Z | ý nghĩa các chữ cái A đến H trên dây chuyền | chữ cái A B C D E F G H tên tiếng Việt, chọn dây chuyền chữ cái cho tên Anh Bảo Chi, charm chữ cái theo tên người yêu | I / C | Ngách long-tail dễ lên Top 1 — **Ngách** | Rất thấp | P1 | Blog + Internal links (Ngày 22) |
| 23 | P2: Chữ cái A–Z | ý nghĩa các chữ cái K đến N trên dây chuyền | dây chuyền chữ K L M N đẹp, tặng dây chuyền chữ L M N cho bạn gái, charm chữ cái cho tên Linh Mai Ngọc Nhi, mặt dây chuyền chữ K | I / C | Ngách long-tail dễ lên Top 1 — **Ngách** | Rất thấp | P1 | Blog + Internal links (Ngày 23) |
| 24 | P2: Chữ cái A–Z | ý nghĩa các chữ cái P đến Z trên dây chuyền | dây chuyền chữ P Q R S T V Y Z, chọn charm chữ cho tên Phương Quỳnh Thảo Vy, dây chuyền chữ T đẹp, mặt dây chuyền chữ V | I / C | Ngách long-tail dễ lên Top 1 — **Ngách** | Rất thấp | P1 | Blog + Internal links (Ngày 24) |
| 25 | P5: Local & Chuyển đổi | đặt trước pre-order dây chuyền charm chữ cái | pre-order trang sức chữ cái mất bao lâu, cách đặt dây chuyền chữ cái đúng ngày sinh nhật, kinh nghiệm đặt quà sinh nhật sớm | I / T | Giảm rào cản `pre-order 10-15 ngày` — **Ngách BOFU** | Rất thấp | P0 | Blog + Policy link (Ngày 25) |
| 26 | P1: Quà sinh nhật | lời chúc sinh nhật bạn gái kèm quà trang sức | lời chúc sinh nhật ngọt ngào cho người yêu, viết thiệp tặng dây chuyền sinh nhật, status tặng quà bạn gái tiểu thư, lời chúc ngắn gọn | I | Học mô hình kéo traffic của Cara Luna — **Rất cao** | Trung bình | P1 | Blog + CTA ghi chú thiệp (Ngày 26) |
| 27 | P1: Quà sinh nhật | lời chúc sinh nhật bạn thân nữ hài hước và tình cảm | lời chúc sinh nhật bestie ý nghĩa, ghi thiệp tặng bạn thân nữ, lời chúc sinh nhật ngắn hay, món quà tặng kèm thiệp sinh nhật | I | `quà sinh nhật bạn thân nữ` đỉnh 49 — **Cao** | Trung bình | P1 | Blog + `Twin Charm Duo` (Ngày 27) |
| 28 | P2: Chữ cái A–Z | dây chuyền chữ cái cho người yêu | tặng dây chuyền chữ cái đầu tên anh hay tên em, dây chuyền initial đôi tình nhân, ý nghĩa đeo chữ cái của người yêu | I / C | Cảm xúc cao, dễ viral TikTok/Facebook — **Trung bình** | Thấp | P1 | Blog + `Velvet` & `Twin` (Ngày 28) |
| 29 | P1: Quà sinh nhật | hộp quà tặng trang sức sinh nhật tiểu thư | cách gói quà trang sức đẹp sang chảnh, hộp quà hồng ánh sao vàng, unboxing hộp quà Kitten Charm, túi chống oxy hóa trang sức | C / T | Điểm chạm cảm xúc nâng tỷ lệ chốt đơn — **Trung bình** | Thấp | P1 | Blog + Gallery (Ngày 29) |
| 30 | P1: Quà sinh nhật | cách chọn dây chuyền làm quà sinh nhật theo tính cách | chọn trang sức theo phong cách bạn gái, nàng ngọt ngào hợp dây chuyền gì, nàng tối giản chọn charm nào, trắc nghiệm chọn quà sinh nhật | C | Tổng kết & liên kết chéo toàn bộ Tháng 1 — **Trung bình** | Thấp | P0 | Blog Hub (Ngày 30) |
| 31 | P3: Coquette & Phối đồ | phong cách coquette là gì | coquette aesthetic là gì, nguồn gốc phong cách coquette, đặc trưng thời trang coquette core, phụ kiện không thể thiếu của coquette | I | `coquette` TB 21.1, Rising `coquette meaning +130%` — **Cao** | Trung bình | P0 | Blog Pillar (Ngày 31) |
| 32 | P3: Coquette & Phối đồ | phụ kiện phong cách coquette tiểu thư | phụ kiện coquette gồm những gì, dây chuyền phong cách coquette, cách chọn trang sức coquette không bị sến, trend nơ và ngọc trai | C / T | Giao điểm USP chính của Kitten Charm — **Trung bình** | Rất thấp | P0 | Blog Pillar + `/products.html` (Ngày 32) |
| 33 | P3: Coquette & Phối đồ | cách phối đồ tiểu thư đi tiệc tối | outfit tiểu thư sang chảnh đi tiệc, phối dây chuyền lấp lánh với váy dự tiệc, phụ kiện đi đám cưới cho nữ, váy trắng đeo dây chuyền gì | I / C | `phong cách tiểu thư` bùng lên **52** T12 — **Cao** | Trung bình | P1 | Blog + `Velvet Heart` (Ngày 33) |
| 34 | P3: Coquette & Phối đồ | phối đồ coquette đi trà chiều và chụp ảnh | outfit cafe trà chiều kiểu Pháp, phối váy hoa nhí với dây chuyền charm, phụ kiện chụp ảnh sống ảo đẹp, style nàng thơ nhẹ nhàng | I | Lối sống đúng tệp 18–28 tuổi — **Trung bình** | Thấp | P1 | Blog + `Coquette Letter` (Ngày 34) |
| 35 | P3: Coquette & Phối đồ | phân biệt coquette, balletcore và old money tiểu thư | so sánh phong cách coquette và balletcore, old money chic kết hợp coquette, chọn trang sức theo aesthetic, xu hướng thời trang nữ tính | I | Bắt trend `coquette core +150%` — **Trung bình** | Thấp | P1 | Blog + `Nova Oval Initial` (Ngày 35) |
| 36 | P3: Coquette & Phối đồ | phối đồ phong cách tiểu thư diện Tết | phụ kiện mặc áo dài cách tân đẹp, đeo dây chuyền gì với áo dài Tết, trang sức màu vàng hợp đồ Tết, outfit du xuân tiểu thư | I / C | Đón sóng `phong cách tiểu thư` đỉnh 52 T12–T1 — **Cao** | Trung bình | P0 | Blog mùa vụ T1 (Ngày 36) |
| 37 | P3: Coquette & Phối đồ | dark coquette và soft coquette khác nhau thế nào | phong cách dark coquette là gì, phối đồ soft coquette màu hồng phấn, chọn dây chuyền bạc hay vàng cho dark coquette, thẩm mỹ coquette | I | `dark coquette` Top 10 trên Google Trends — **Trung bình** | Rất thấp | P1 | Blog + Gold/Silver (Ngày 37) |
| 38 | P3: Coquette & Phối đồ | phối dây chuyền theo từng kiểu cổ áo | váy cổ vuông đeo dây chuyền gì, áo trễ vai hợp vòng cổ nào, cổ chữ V đeo mặt dây chuyền gì, áo cổ tim phối dây chuyền charm | I / C | Intent giải quyết vấn đề cụ thể, evergreen — **Cao** | Thấp–TB | P1 | Blog + 5 SKU (Ngày 38) |
| 39 | P3: Coquette & Phối đồ | phối phụ kiện màu hồng pastel không bị sến | cách phối trang sức đá hồng tinh tế, màu hồng phấn kết hợp vàng 18k, phối đồ hồng trắng kiểu tiểu thư, mẹo mặc đồ pink glam | I | Đúng DNA Pink Glam của thương hiệu — **Trung bình** | Thấp | P1 | Blog + `Velvet Heart` (Ngày 39) |
| 40 | P3: Coquette & Phối đồ | phối đồ công sở nữ tính cùng dây chuyền charm mảnh | trang sức đi làm nhẹ nhàng tinh tế, dây chuyền công sở dưới 400k, phối áo sơ mi với vòng cổ chữ cái, style tiểu thư văn phòng | I / C | Mở rộng tệp nữ 24–35 tuổi đi làm — **Trung bình** | Thấp | P1 | Blog + `Nova Oval Initial` (Ngày 40) |
| 41 | P3: Coquette & Phối đồ | phối dây chuyền vỏ sò xà cừ đi biển mùa hè | phụ kiện đi biển phong cách nàng tiên cá, mermaidcore jewelry là gì, phối váy maxi với dây chuyền xà cừ, trang sức chụp ảnh biển | I / C | Đón đỉnh phụ `coquette` T7 (33) — **Trung bình** | Rất thấp | P1 | Blog + `Seashell Whisper` (Ngày 41) |
| 42 | P3: Coquette & Phối đồ | phối trang sức đi hẹn hò buổi tối lãng mạn | đeo dây chuyền gì đi date đầu, outfit đi hẹn hò sang nhẹ nhàng, điểm nhấn xương quai xanh thu hút, phụ kiện tôn da buổi tối | I / C | Đánh đúng nhu cầu 18–30 tuổi — **Trung bình** | Thấp | P1 | Blog + `Coquette` & `Velvet` (Ngày 42) |
| 43 | P3: Coquette & Phối đồ | phụ kiện chụp ảnh kỷ yếu và sinh nhật concept tiểu thư | trang sức chụp ảnh sinh nhật đẹp, phụ kiện chụp kỷ yếu nhẹ nhàng, cách phối vòng cổ khi chụp studio, outfit sinh nhật công chúa | I / C | Tệp 16–24 tuổi cực mạnh trên TikTok — **Trung bình** | Thấp | P1 | Blog + `Coquette Letter` (Ngày 43) |
| 44 | P3: Coquette & Phối đồ | phối dây chuyền vàng với váy trắng và váy đen | váy trắng đeo dây chuyền vàng hay bạc, đầm đen phối phụ kiện gì nổi bật, quy tắc tương phản trang sức, trang sức tone vàng ấm | I / C | Truy vấn phối đồ thường gặp hàng ngày — **Cao** | Thấp–TB | P1 | Blog + 5 SKU (Ngày 44) |
| 45 | P3: Coquette & Phối đồ | tạo không gian trưng bày trang sức coquette decor | coquette decor bàn trang điểm, cách sắp xếp hộp trang sức đẹp, ý tưởng góc chụp ảnh phụ kiện tiểu thư, bảo quản dây chuyền trên khay | I | Đón Rising **`coquette decor +250%`** — **Cao** | Rất thấp | P1 | Blog + Link SP/Box (Ngày 45) |
| 46 | P3: Coquette & Phối đồ | phong cách tiểu thư Hàn Quốc vs Pháp khác gì | trang sức kiểu Hàn nhẹ nhàng, vòng cổ Parisian chic tối giản, phối nơ kiểu Pháp và Hàn, xu hướng phụ kiện nữ châu Á 2026–2027 | I | Mở rộng Topical Authority — **Trung bình** | Thấp | P2 | Blog (Ngày 46) |
| 47 | P3: Coquette & Phối đồ | phối đồ tựu trường và đi học thanh lịch cho nữ sinh | phụ kiện đi học không lố cho sinh viên, dây chuyền mảnh hợp áo polo sơ mi, trang sức 16–22 tuổi giá mềm, quà tựu trường nữ | I / C | Chạm tệp 16–22 tuổi — **Trung bình** | Thấp | P2 | Blog + `Seashell` & `Twin` (Ngày 47) |
| 48 | P3: Coquette & Phối đồ | xu hướng phụ kiện trang sức nữ 2027 | trend trang sức nữ năm 2027, dây chuyền chữ cái có còn hot không, xu hướng xà cừ và charm nơ, màu kim loại lên ngôi 2027 | I | Đúng thời điểm đầu năm 2027, thu hút backlink — **Trung bình** | Thấp | P1 | Blog Pillar (Ngày 48) |
| 49 | P4: Chất liệu & Bảo quản | thép titan mạ vàng 18k có bền màu không | dây chuyền thép titan có bị đen không, titan mạ vàng có gây dị ứng không, ưu nhược điểm thép titan mạ vàng, cách nhận biết titan xịn | I / C | Giảm lo ngại lớn nhất khi mua trang sức 320–380k — **Cao** | Trung bình | P0 | Blog E-E-A-T (Ngày 49) |
| 50 | P4: Chất liệu & Bảo quản | đồng thân thiện môi trường mạ vàng thật là gì | eco-friendly gold plated copper là gì, đồng mạ vàng thật có an toàn cho da không, khác gì hợp kim kẽm rẻ tiền, độ bền lớp mạ vàng thật | I | Chứng minh minh bạch chất liệu thật Kitten Charm — **Ngách** | Rất thấp | P0 | Blog E-E-A-T (Ngày 50) |
| 51 | P4: Chất liệu & Bảo quản | vỏ trai bướm trắng xà cừ tự nhiên có đặc điểm gì | mother of pearl là gì, cách phân biệt xà cừ thật và nhựa giả, vì sao mặt sau vỏ xà cừ không đều, ý nghĩa ánh ngũ sắc xà cừ | I | Giải thích `craftNote` của `Seashell Whisper` — **Trung bình** | Rất thấp | P0 | Blog E-E-A-T (Ngày 51) |
| 52 | P4: Chất liệu & Bảo quản | đá zircon CZ và pha lê hồng khác gì kim cương nhân tạo | cubic zirconia CZ là gì, cách vệ sinh đá CZ luôn sáng lấp lánh, đá pha lê hồng cắt facet, tại sao đá zircon bắt sáng đẹp | I | Nâng uy tín chuyên môn trang sức — **Trung bình** | Thấp | P1 | Blog E-E-A-T (Ngày 52) |
| 53 | P4: Chất liệu & Bảo quản | so sánh dây chuyền mạ vàng 18k và bạc S925 | nên mua dây chuyền bạc S925 hay mạ vàng 18k, mạ vàng 18k có dễ xỉn hơn bạc không, ngân sách 350k chọn chất liệu nào, ưu nhược điểm từng loại | C | Giải quyết so sánh với đối thủ `Cara Luna` — **Cao** | Trung bình | P0 | Blog + 5 SKU (Ngày 53) |
| 54 | P4: Chất liệu & Bảo quản | cách vệ sinh dây chuyền đính đá và xà cừ tại nhà | làm sạch dây chuyền mạ vàng bằng gì, có nên dùng kem đánh răng vệ sinh trang sức, cách lau mặt xà cừ đúng cách, mẹo làm sáng đá CZ | I | Truy vấn chăm sóc sau mua — **Cao** | Trung bình | P1 | Blog + Schema HowTo/FAQ (Ngày 54) |
| 55 | P4: Chất liệu & Bảo quản | 7 thói quen khiến dây chuyền mạ vàng nhanh xỉn màu | vì sao dây chuyền mới mua bị đổi màu, xịt nước hoa lên dây chuyền có sao không, mồ hôi muối có làm xỉn vàng mạ, mẹo đeo bền màu | I | Khai thác insight "đeo sau cùng, tháo đầu tiên" — **Trung bình** | Thấp | P1 | Blog (Ngày 55) |
| 56 | P4: Chất liệu & Bảo quản | ý nghĩa biểu tượng nơ, trái tim, ngôi sao và vỏ sò | biểu tượng chiếc nơ trong thời trang coquette, ý nghĩa charm ngôi sao Bắc Đẩu, charm vỏ sò đại diện cho điều gì, chọn charm theo thông điệp | I | Storytelling gắn trực tiếp 5 thiết kế — **Trung bình** | Thấp | P1 | Blog + 5 SKU (Ngày 56) |
| 57 | P4: Chất liệu & Bảo quản | da nhạy cảm có đeo được dây chuyền mạ vàng không | trang sức không gây ngứa cổ, nguyên nhân dị ứng trang sức, cách chọn dây chuyền cho da nhạy cảm, lưu ý với niken trong trang sức | I | E-E-A-T chăm sóc sức khỏe da khi đeo phụ kiện — **Trung bình** | Thấp | P1 | Blog (Ngày 57) |
| 58 | P4: Chất liệu & Bảo quản | cách gỡ dây chuyền mảnh bị rối cực nhanh | mẹo gỡ dây chuyền bị thắt nút, cách bảo quản dây chuyền khi đi du lịch, chống rối khi đeo nhiều tầng dây chuyền, túi zip đựng trang sức | I | Traffic evergreen cực tốt, dễ chia sẻ — **Cao** | Trung bình | P2 | Blog (Ngày 58) |
| 59 | P4: Chất liệu & Bảo quản | cách phân biệt dây chuyền mạ vàng cao cấp và hàng rẻ tiền | dấu hiệu nhận biết lớp mạ vàng mỏng, độ hoàn thiện móc khóa và tăng đơ, vì sao trang sức 50k dễ đen cổ, mẹo kiểm tra đá đính chắc | I / C | Giáo dục khách hàng về chênh lệch giá 320k vs 50k — **Trung bình** | Thấp | P1 | Blog (Ngày 59) |
| 60 | P4: Chất liệu & Bảo quản | quy tắc chăm sóc và bảo hành trang sức tại Kitten Charm | bảo hành kỹ thuật 6 tháng là gì, đổi mới 3 tháng lỗi chất lượng, quy trình đổi trả 7 ngày, mẹo giữ túi chống oxy hóa | I / T | Xây dựng niềm tin (Trust signal) trước thanh toán — **Ngách BOFU** | Rất thấp | P0 | Blog + Policy (Ngày 60) |
| 61 | P1: Quà sinh nhật | quà sinh nhật cho bạn gái 18–20 tuổi ý nghĩa | quà sinh nhật nữ sinh viên, quà sinh nhật tuổi 18 cho con gái, quà sinh nhật tuổi 20 lãng mạn, gợi ý trang sức dưới 400k | C / T | Phân khúc tuổi trẻ nhất của khách hàng 16–35 — **Cao** | Trung bình | P1 | Blog + `Coquette` & `Seashell` (Ngày 61) |
| 62 | P1: Quà sinh nhật | quà sinh nhật cho phụ nữ 25–30 tuổi tinh tế | tặng quà sinh nhật cho bạn gái đi làm, quà sinh nhật tuổi 25 nữ, món quà nhỏ nhưng sang cho phụ nữ, chọn dây chuyền nữ thanh lịch | C / T | Phân khúc có khả năng chi trả & mua combo cao — **Cao** | Trung bình | P1 | Blog + `Nova` & `Velvet` (Ngày 62) |
| 63 | P1: Quà sinh nhật | quà sinh nhật cho chị em gái tuổi 30–35 | quà sinh nhật cho chị gái ý nghĩa, tặng em gái sinh nhật nên mua gì, quà trang sức thanh lịch tuổi 30, quà tặng nhẹ nhàng không phô trương | C / T | Phủ trọn dải 16–35 của khách hàng mục tiêu — **Trung bình** | Thấp | P2 | Blog + `Nova Oval Initial` (Ngày 63) |
| 64 | P1: Quà sinh nhật | quà sinh nhật cho bạn gái mới quen không gây ngại | tặng gì cho crush ngày sinh nhật, quà sinh nhật tinh tế dưới 400k cho crush, nên tặng dây chuyền hay mỹ phẩm cho bạn gái mới quen | C | Đau điểm tâm lý nam giới mua quà — **Cao** | Thấp–TB | P1 | Blog + `Seashell` & `Coquette` (Ngày 64) |
| 65 | P1: Quà sinh nhật | quà sinh nhật cho bạn gái yêu xa ý nghĩa | gửi quà sinh nhật cho người yêu ở xa, hộp quà kèm thiệp viết tay giao tận nơi, quà tặng nhắc nhớ khi yêu xa, dây chuyền chữ cái cặp | C / T | Thế mạnh gói hộp quà + viết thiệp hộ — **Trung bình** | Thấp | P1 | Blog + Cart note (Ngày 65) |
| 66 | P1: Quà sinh nhật | quà sinh nhật cho hội bạn thân nữ theo nhóm | tặng quà đồng điệu cho nhóm 3–4 bạn thân, set quà dây chuyền đôi chữ cái, ưu đãi mua nhiều charm giảm 10%, quà nhóm nữ siêu xinh | C / T | Kéo giá trị đơn hàng trung bình (AOV) — **Ngách** | Rất thấp | P1 | Blog + Combo 10% (Ngày 66) |
| 67 | P1: Quà sinh nhật | quà sinh nhật cho nàng cung Lửa và cung Khí | chọn trang sức theo 12 cung hoàng đạo, quà sinh nhật cho Bạch Dương Sư Tử Nhân Mã, quà cho Song Tử Thiên Bình Bảo Bình | I / C | Cá nhân hóa kết hợp chiêm tinh học, viral cao — **Trung bình** | Thấp | P2 | Blog (Ngày 67) |
| 68 | P1: Quà sinh nhật | quà sinh nhật cho nàng cung Đất và cung Nước | quà sinh nhật cho Cự Giải Song Ngư Bọ Cạp, chọn dây chuyền hợp Kim Ngưu Xử Nữ Ma Kết, mặt xà cừ hợp cung nước không | I / C | Bổ trợ cụm cung hoàng đạo — **Trung bình** | Thấp | P2 | Blog + `Seashell` & `Nova` (Ngày 68) |
| 69 | P1: Quà sinh nhật | tự thưởng quà sinh nhật cho bản thân nữ | self-gift ideas cho phụ nữ, vì sao nên mua trang sức tự thưởng mình, quà tặng nhỏ tạo niềm vui tuổi mới, dây chuyền chữ cái tên mình | I / C | Khai thác insight nữ tự mua cho mình — **Trung bình** | Thấp | P1 | Blog + 5 SKU (Ngày 69) |
| 70 | P1: Quà sinh nhật | quà kỷ niệm 1 năm yêu nhau cho bạn gái dưới 500k | quà anniversary ngọt ngào ý nghĩa, kỷ niệm 100 ngày yêu tặng gì, dây chuyền trái tim kỷ niệm ngày yêu, set quà kèm mã giảm giá | C / T | Mở rộng ngoài dịp sinh nhật — **Cao** | Trung bình | P1 | Blog + `Velvet Heart` (Ngày 70) |
| 71 | P1: Quà sinh nhật | quà 20/10 cho bạn gái và đồng nghiệp nữ | quà ngày Phụ nữ Việt Nam 20/10 dưới 400k, tặng dây chuyền charm ngày 20/10, quà 20/10 ý nghĩa tại TP.HCM, hộp quà tặng sẵn | C / T | Đón đỉnh `quà tặng sinh nhật bạn gái` & `vòng tay charm` T10 — **Rất cao** | Cao | P1 | Blog chuẩn bị sớm cho Q4 (Ngày 71) |
| 72 | P1: Quà sinh nhật | quà Giáng sinh Noel cho bạn gái phong cách tiểu thư | quà noel cho người yêu nữ dưới 400k, gợi ý quà giáng sinh lấp lánh, hộp quà noel ánh sao vàng, tặng dây chuyền đêm giáng sinh | C / T | Đón đỉnh T12 (`vòng cổ chữ cái` 100) — **Cao** | Trung bình | P1 | Blog chuẩn bị Q4 (Ngày 72) |
| 73 | P1: Quà sinh nhật | nên tặng son môi, nước hoa hay dây chuyền sinh nhật | so sánh quà sinh nhật cho bạn gái, vì sao trang sức bền lâu hơn hoa tươi, quà tặng không sợ chọn sai size hay màu son | C | Xử lý do dự giữa các loại quà phổ biến — **Trung bình** | Thấp | P0 | Blog chuyển đổi cao (Ngày 73) |
| 74 | P5: Local & Chuyển đổi | top shop bán dây chuyền chữ cái đẹp ở TP.HCM | mua dây chuyền chữ cái tphcm, cửa hàng trang sức tiểu thư sài gòn, shop phụ kiện coquette uy tín tphcm, địa chỉ bán charm chữ | L / C | `dây chuyền chữ cái` & `charm` HCM **100** — **Cao** | Thấp–TB | P0 | Blog Listicle (Ngày 74) |
| 75 | P5: Local & Chuyển đổi | shop phụ kiện trang sức nữ đẹp Quận 7 | mua quà sinh nhật nữ quận 7, cửa hàng dây chuyền charm phú mỹ hưng, shop trang sức giao hỏa tốc quận 7, freeship quận 7 | L / T | Local SEO trọng tâm boutique Q7 — **Trung bình** | Rất thấp | P0 | Blog Local (Ngày 75) |
| 76 | P5: Local & Chuyển đổi | so sánh dây chuyền chữ cái 350k và bạc/vàng 1.5–2 triệu | nên mua dây chuyền mạ vàng hay vàng thật, có nên chi 2 triệu mua dây chuyền chữ cái, ưu điểm trang sức thời trang cá nhân hóa | C | Đánh trực diện khoảng trống giá vs `Cara Luna / Gix / Dot Dot Gem` — **Ngách BOFU** | Rất thấp | P0 | Blog so sánh (Ngày 76) |
| 77 | P5: Local & Chuyển đổi | review chi tiết 5 mẫu dây chuyền Kitten Charm | đánh giá dây chuyền Coquette Letter Edit, review Nova Oval Initial thật, xem cận cảnh Velvet Heart Letter, có nên mua Kitten Charm | C / T | Bài review thương hiệu / BOFU — **Ngách BOFU** | Rất thấp | P0 | Blog Review (Ngày 77) |
| 78 | P5: Local & Chuyển đổi | review Coquette Letter Edit vs Velvet Heart Letter | nên chọn mẫu dây chuyền nơ hay tim hồng, so sánh 2 mẫu bán chạy nhất Kitten Charm, chọn dây chuyền hợp mặt tròn hay mặt dài | C / T | Hỗ trợ chốt đơn giữa 2 SKU view cao nhất GA4 — **Ngách BOFU** | Rất thấp | P0 | Blog So sánh SKU (Ngày 78) |
| 79 | P5: Local & Chuyển đổi | review Nova Oval Initial vs Seashell Whisper | nên chọn dây chuyền xà cừ oval hay vỏ sò, so sánh 2 mẫu xà cừ Kitten Charm, charm xà cừ hợp đi biển hay đi làm | C / T | Hỗ trợ chốt đơn 2 SKU xà cừ — **Ngách BOFU** | Rất thấp | P0 | Blog So sánh SKU (Ngày 79) |
| 80 | P5: Local & Chuyển đổi | mua quà sinh nhật nữ giao nhanh nội thành TP.HCM | đặt quà sinh nhật nữ giao hỏa tốc sài gòn, quy trình đặt hàng giao nhanh Kitten Charm, freeship quận 7 đơn 500k, kiểm tra đơn hàng online | L / T | Chuyển đổi khách cần giao nhanh — **Trung bình** | Rất thấp | P1 | Blog Local + `/order-tracking.html` (Ngày 80) |
| 81 | P5: Local & Chuyển đổi | cách chụp ảnh khoe dây chuyền đẹp trên Instagram và TikTok | mẹo chụp cận cảnh trang sức bằng điện thoại, ánh sáng đẹp chụp charm lấp lánh, pose dáng khoe xương quai xanh và dây chuyền, flatlay hộp quà | I | Khuyến khích UGC / feedback khách hàng — **Trung bình** | Thấp | P2 | Blog (Ngày 81) |
| 82 | P5: Local & Chuyển đổi | hướng dẫn chọn combo 2 dây chuyền tối ưu ưu đãi | mua 2 charm giảm 10% áp dụng thế nào, dùng mã KITTEN10 hay CHARM50 lợi hơn, gợi ý cặp dây chuyền phối đẹp nhất, freeship 500k/990k | T | Tăng AOV từ 350k lên ~650–700k — **Ngách BOFU** | Rất thấp | P0 | Blog + `cart.html` (Ngày 82) |
| 83 | P6: Danh mục mới | vòng tay charm chữ cái phong cách tiểu thư | vòng tay charm nữ đẹp, lắc tay charm chữ cái giá dưới 400k, cách chọn vòng tay charm hợp cổ tay, xu hướng vòng tay charm 2027 | C / T | `vòng tay charm` TB **27,9**, đỉnh **100** (T2 & T3) — **Rất cao** | Trung bình | P0 | Blog đón `/products.html?cat=vong-kieng-tay` (Ngày 83) |
| 84 | P6: Danh mục mới | cách phối vòng tay charm và kiềng tay ánh vàng | layer vòng tay với đồng hồ đẹp, kiềng tay mạ vàng sang chảnh, quy tắc phối lắc tay cho cổ tay nhỏ, mix & match charm tay và dây chuyền | I / C | Đón danh mục `Vòng / Kiềng Tay` sắp ra mắt — **Trung bình** | Thấp | P1 | Blog đón danh mục (Ngày 84) |
| 85 | P6: Danh mục mới | khuyên tai ngọc trai phong cách tiểu thư | bông tai ngọc trai đi tiệc đẹp, chọn khuyên tai ngọc trai theo khuôn mặt, khuyên tai ngọc trai hiện đại không bị già, phối với dây chuyền | C / T | `khuyên tai ngọc trai` nổi lên cuối T12 — **Trung bình** | Trung bình | P1 | Blog đón `/products.html?cat=khuyen-tai` (Ngày 85) |
| 86 | P6: Danh mục mới | khuyên tai nơ đá và pha lê bắt sáng | bông tai nơ coquette dễ thương, khuyên tai đính đá hồng tiểu thư, mẹo đeo khuyên tai nơ đi tiệc tối, cách vệ sinh khuyên tai đá | C / T | Đánh ngách `coquette` + danh mục `Khuyên Tai` — **Trung bình** | Rất thấp | P1 | Blog đón danh mục (Ngày 86) |
| 87 | P6: Danh mục mới | chọn khuyên tai theo dáng khuôn mặt tròn dài vuông | mặt tròn nên đeo khuyên tai dáng nào, mặt trái xoan hợp bông tai gì, cách tôn đường viền hàm bằng khuyên tai, cẩm nang chọn hoa tai | I / C | Traffic evergreen cực rộng cho danh mục `Khuyên Tai` — **Cao** | Trung bình | P1 | Blog đón danh mục (Ngày 87) |
| 88 | P6: Danh mục mới | khuyên rốn thép y tế mạ vàng có an toàn không | khuyên rốn thép y tế 316L là gì, khuyên rốn đính đá hồng tiểu thư, cách chọn khuyên rốn không bị kích ứng, phối đồ mùa hè khoe khuyên rốn | I / C | Đón danh mục `Khuyên Rốn` (`/products.html?cat=khuyen-ron`) — **Trung bình** | Thấp | P1 | Blog đón danh mục (Ngày 88) |
| 89 | P6: Danh mục mới | cách phối full set phụ kiện tiểu thư từ đầu đến chân | combo dây chuyền khuyên tai vòng tay tiểu thư, quy tắc 3 điểm nhấn trang sức, phối phụ kiện đi tiệc không rối mắt, mua full set coquette | I / C | Liên kết cả 4 danh mục (`Dây chuyền` + 3 danh mục mới) — **Trung bình** | Thấp | P1 | Blog Hub (Ngày 89) |
| 90 | P6: Danh mục mới | cẩm nang toàn tập về quà tặng và trang sức Kitten Charm | tổng hợp hướng dẫn chọn dây chuyền chữ cái, checklist quà sinh nhật nàng thơ, câu hỏi thường gặp Kitten Charm, lộ trình BST mới 2027 | C / T | Mega Hub kết nối toàn bộ 89 bài viết + internal links — **Ngách BOFU** | Rất thấp | P0 | Mega Hub (Ngày 90) |

---

## PHẦN 3 — Ý Tưởng & Chiến Lược Triển Khai SEO Toàn Diện

### 3.1. Kiến trúc Topic Cluster (`Hub → Spoke → Product Page`)

```text
TRANG CHỦ (/)
 ├── Danh mục sản phẩm (/products.html)
 │    ├── Dây Chuyền Charm (/products.html?cat=day-chuyen-charm) ── 5 SKU (/san-pham/<slug>)
 │    ├── [MỚI] Trang Quà Tặng Dưới 400K (/qua-tang-sinh-nhat-duoi-400k)
 │    ├── [MỚI] Trang Quà Cho Bạn Gái (/qua-tang-ban-gai)
 │    ├── [MỚI] Trang Quà Cho Bạn Thân Nữ (/qua-tang-ban-than-nu)
 │    ├── [Sắp ra mắt] Vòng/Kiềng Tay · Khuyên Tai · Khuyên Rốn
 │    └── Waitlist / Newsletter nhận ưu đãi KITTEN10
 └── BLOG HUB (/blog.html) — 6 chuyên mục (nâng từ 4 lên 6 trong data/content.json)
      ├── 1. Quà Tặng Sinh Nhật (`qua-tang-sinh-nhat`) [P1] ── 25 bài
      ├── 2. Charm Chữ Cái A–Z (`chuyen-charm`) [P2] ──────── 14 bài
      ├── 3. Phối Đồ Tiểu Thư (`phoi-do-tieu-thu`) [P3] ───── 19 bài
      ├── 4. Chất Liệu & Bảo Quản (`bao-quan-trang-suc`) [P4] ─ 13 bài
      ├── 5. Review & Cẩm Nang Mua (`uu-dai-vip`) [P5] ─────── 11 bài
      └── 6. Xu Hướng & BST Mới (`xu-huong-bst-moi`) [P6] ──── 8 bài
```

### 3.2. Các ý tưởng SEO đột phá học hỏi & vượt mặt đối thủ
1. **Học Dot Dot Gem — tạo 3 Landing Page Quà tặng theo ngân sách & đối tượng:** *"Quà dưới 400K"*, *"Quà tặng bạn gái"*, *"Quà cho bạn thân nữ"* (ngay trên thanh menu hoặc dropdown `Quà Tặng`), giúp biến traffic từ các bài Top/Listicle thành đơn hàng nhanh gấp 2–3 lần.
2. **Học Drama Queen — đưa `Dây Chuyền Chữ Cái` lên menu cấp 1**, nhưng vượt trội bằng 5 thiết kế nhiều charm (nơ, xà cừ, vỏ sò, tim hồng, sao) + **hệ thống 90 bài blog** trong khi Drama Queen đang 404/rỗng.
3. **Học Cara Luna — phủ cụm bài *Lời chúc & Thiệp viết tay***, nhưng gắn trực tiếp vào tính năng **"Ghi chú thiệp sinh nhật tại giỏ hàng"** của Kitten Charm.
4. **Học Gix Jewel — xây bài E-E-A-T kỹ thuật** (bảng đo chiều dài dây `40+5cm`, giải thích vỏ trai bướm trắng tự nhiên, so sánh đồng mạ vàng vs thép titan vs bạc S925), kèm ảnh chụp macro thật 100%.
5. **Xử lý tinh tế rào cản `Pre-order 10–15 ngày`:** Biến nhược điểm chờ hàng thành **tâm lý "chuẩn bị riêng theo chữ cái A–Z của người nhận"** + chèn box *"Nhắc lịch: Đặt trước ngày sinh nhật tối thiểu 12–15 ngày để kịp nhận hộp quà sao vàng"* trong mọi bài quà tặng.
6. **Chuyển hóa `coquette` phi mua hàng (`icon`/`emoji`):** Không viết bài tổng hợp copy-paste emoji; thay vào đó tập trung vào `coquette là gì`, `coquette core`, `coquette decor`, `style coquette`, `dark coquette` và luôn dẫn về **mẫu nơ `Coquette Letter Edit`**.

### 3.3. Checklist On-Page SEO chuẩn cho MỌI bài viết trong 90 ngày
- **Slug URL:** `/blog/<slug-chua-tu-khoa-khong-dau>` (ngắn 5–8 từ, không dùng ngày tháng hay ID).
- **Meta Title:** `≤ 60 ký tự`, từ khóa chính đứng đầu/giữa, có điểm nhấn (`2027`, `Dưới 400K`, `A–Z`, `Chuẩn Tiểu Thư`).
- **Meta Description:** `145–160 ký tự`, nêu lợi ích + hộp quà sao vàng + lời kêu gọi hành động (`CTA`).
- **Độ dài & Định dạng:** Bài Pillar `1.600–2.400 từ`, bài Spoke/Listicle `1.000–1.500 từ`; đoạn ngắn 2–4 dòng; có bảng so sánh hoặc checklist bullet; **chèn 3–5 FAQ** cuối bài kèm JSON-LD `FAQPage`.
- **Schema bắt buộc:** `Article` (author, datePublished, dateModified, image), `BreadcrumbList`, và `FAQPage` cho bài hướng dẫn/so sánh.
- **Internal Links (tối thiểu 4 link/bài):** 1 link về bài Pillar cùng cụm + 1 link sang bài chéo cụm + **2 link về trang sản phẩm `/san-pham/<slug>`** (anchor text tự nhiên chứa tên sản phẩm/từ khóa).
- **Hình ảnh:** Xuất định dạng **WebP** qua `scripts/optimize-images.js`, dung lượng `< 100 KB`, đặt tên file theo từ khóa (vd: `day-chuyen-no-coquette-chu-cai.webp`), đầy đủ `alt`, `width`, `height`, `loading="lazy"` (trừ ảnh cover hero đầu trang).
- **CRO cuối bài:** Thẻ sản phẩm nổi bật (`featuredProductId`) + nhắc ưu đãi **Mua 2 giảm 10% món thấp nhất**, mã **`KITTEN10`** / **`CHARM50`**, và freeship Quận 7 từ `500.000đ`.

### 3.4. Lộ trình KPI đo lường trên GSC & GA4 (Ngày 30 → 60 → 90)

| Mốc thời gian | Chỉ số GSC mục tiêu | Chỉ số GA4 mục tiêu | Mốc triển khai kỹ thuật & nội dung |
|---|---|---|---|
| **Ngày 30** | Domain đồng bộ, sitemap `Thành công`, **`≥ 35`** URL được index; **`≥ 300–600`** impressions/tháng; biến mất dần truy vấn cũ `bánh donut` | Đổi ngành & cài xong Key Events; **`150–300`** Organic users/tháng; thời gian đọc Blog TB `≥ 1p30s` | Hoàn thành 5 sửa lỗi P0 + nâng cấp `art_1`–`art_4` + xuất bản 30 bài Tháng 1 (kịp đón Valentine & 8/3) |
| **Ngày 60** | **`≥ 70`** URL được index; **`1.500–3.500`** impressions/tháng; **`≥ 10–15`** từ khóa ngách vào Top 10–20 | **`500–1.000`** Organic users/tháng; `blog_to_product_click` đạt **`≥ 8%`**; bắt đầu phát sinh `add_to_cart` từ Organic | Xuất bản đủ 60 bài + mở rộng `blogCategories` + 3 Landing Page Quà tặng |
| **Ngày 90** | **`≥ 100`** URL được index; **`5.000–10.000+`** impressions/tháng; **`≥ 25–40`** từ khóa ngách vào Top 10 (nhóm `chữ cái`, `coquette`, `xà cừ`, `quà <400k`) | **`1.200–2.500`** Organic users/tháng; tỷ lệ chuyển đổi từ Blog → Trang SP **`≥ 10–12%`**; phát sinh đơn hàng Organic đầu tiên đều đặn | Đủ 90 bài + kiểm tra GSC CTR thấp để tối ưu Title/Meta + chuẩn bị bài Q3–Q4 |

---

## PHẦN 4 — Kế Hoạch SEO Content 90 Ngày Chi Tiết (Mỗi Ngày 1 Bài)

> **Lưu ý vận hành:** Mỗi bài viết đều được thiết kế riêng biệt (không gộp ngày, không lặp góc viết), bám sát 5 SKU thực tế, chính sách bảo hành/pre-order thật trong `data/content.json`, và có **Nguồn tham khảo uy tín** (tên ấn phẩm/tổ chức + tên miền gốc/chuyên mục để đội content tra cứu kiểm chứng sự thật, không dùng URL sâu giả định).

### THÁNG 1 (Ngày 1 – Ngày 30): Nền Tảng Chuyển Đổi — Dây Chuyền Chữ Cái A–Z & Quà Sinh Nhật Dưới 400K

#### Ngày 1 (Tuần 1 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Commercial / Transactional — Tìm kiếm tổng hợp các mẫu dây chuyền chữ cái A–Z đẹp, so sánh phong cách và giá để chọn mua.
- **Từ khóa chính:** `dây chuyền chữ cái A-Z`
- **Từ khóa phụ:** `dây chuyền chữ cái theo tên`, `mặt dây chuyền chữ cái đính đá`, `vòng cổ initial đẹp`, `charm chữ cái mạ vàng`, `dây chuyền chữ cái dưới 400k`
- **Chủ đề & Định hướng viết bài:** Bài Pillar trung tâm của toàn bộ website (dài ~2.200 từ). Hướng đến nữ 16–35 và người mua quà muốn tìm 1 thiết kế cá nhân hóa theo chữ cái đầu. So sánh 5 dòng thiết kế chủ lực của Kitten Charm (từ 320k–380k), bảng tóm tắt chất liệu, màu Gold/Silver và hướng dẫn đặt Pre-order 10–15 ngày. Internal link về cả 5 `/san-pham/<slug>` và `/products.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dây Chuyền Chữ Cái A–Z Chuẩn Tiểu Thư: Cẩm Nang Chọn Mẫu Đẹp & Ý Nghĩa 2027
  - `H2`: Vì sao dây chuyền chữ cái A–Z luôn được phái đẹp yêu thích?
    - `H3`: Xu hướng trang sức cá nhân hóa của Gen Z và Millennials
    - `H3`: Sự khác biệt giữa chữ cái trơn tối giản và charm chữ coquette
  - `H2`: Top 5 mẫu dây chuyền chữ cái A–Z nổi bật tại Kitten Charm
    - `H3`: Coquette Letter Edit (340.000đ) — Nơ vàng mềm mại & pha lê hồng
    - `H3`: Nova Oval Initial (360.000đ) & Seashell Whisper (320.000đ) — Điểm nhấn xà cừ ánh ngọc
    - `H3`: Twin Charm Duo (350.000đ) & Velvet Heart Letter (380.000đ) — Lấp lánh tiệc tối
  - `H2`: Cách chọn dây chuyền chữ cái theo màu kim loại và mục đích
    - `H3`: Nên chọn màu Gold hay Silver để tôn da?
    - `H3`: Lưu ý độ dài dây 40+5cm và thời gian Pre-order 10–15 ngày
  - `H2`: Câu hỏi thường gặp khi mua dây chuyền chữ cái A–Z
    - `H3`: Đeo hàng ngày có dễ xỉn màu không?
    - `H3`: Có hỗ trợ hộp quà tặng sẵn và chọn chữ cái theo yêu cầu không?
- **Nguồn tham khảo phù hợp:** Tài liệu sản phẩm nội bộ Kitten Charm (`data/content.json`); ELLE Việt Nam (`elle.vn`) — chuyên mục Xu hướng trang sức cá nhân hóa; Tham chiếu phân khúc giá đối thủ Drama Queen (`dramaqueen.vn`) & Gix Jewel (`gixjewel.com`).

#### Ngày 2 (Tuần 1 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Người mua quà có ngân sách rõ ràng (dưới 400k) cần danh sách gợi ý thiết thực, chốt được nhanh.
- **Từ khóa chính:** `quà sinh nhật cho bạn gái dưới 400k`
- **Từ khóa phụ:** `quà tặng sinh nhật bạn gái ý nghĩa`, `quà sinh nhật cho người yêu giá mềm`, `mua quà sinh nhật cho nữ`, `hộp quà sinh nhật nữ`, `trang sức dưới 400k`
- **Chủ đề & Định hướng viết bài:** Bài Pillar quà tặng chủ lực, đón đỉnh `quà sinh nhật cho nữ` (Google Trends TB 53.6). Đánh trúng khoảng trống giá mà Cara Luna (1.2M+) và Dot Dot Gem (1M–2.1M+) bỏ ngỏ. Phân nhóm quà dưới 400k thành 5 ý tưởng (dây chuyền chữ cái kèm hộp sao vàng, nước hoa mini, son dưỡng, nến thơm, kẹp tóc ruy băng) và nhấn mạnh lợi thế không sợ sai size/màu của dây chuyền. Internal link về `Velvet Heart Letter`, `Coquette Letter Edit` và `/products.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 12+ Quà Sinh Nhật Cho Bạn Gái Dưới 400K Tinh Tế, Ý Nghĩa & Dễ Ghi Điểm
  - `H2`: Tiêu chí chọn quà sinh nhật dưới 400K vẫn nhìn sang chảnh
    - `H3`: Ưu tiên tính cá nhân hóa thay vì chạy theo giá tiền
    - `H3`: Sức mạnh của hộp quà đóng gói chỉn chu và thiệp viết tay
  - `H2`: Gợi ý các nhóm quà sinh nhật cho bạn gái dưới 400K dễ chốt nhất
    - `H3`: Trang sức charm chữ cái A–Z (320.000đ – 380.000đ)
    - `H3`: Mỹ phẩm, phụ kiện tóc và quà decor bàn học/bàn trang điểm
    - `H3`: Gợi ý kết hợp quà trang sức + hoa hoặc thiệp viết tay
  - `H2`: Nên chọn mẫu dây chuyền Kitten Charm nào cho từng kiểu bạn gái?
    - `H3`: Bạn gái ngọt ngào, thích nơ và màu hồng phấn
    - `H3`: Bạn gái thanh lịch, thích phong cách ánh ngọc nhẹ nhàng
  - `H2`: Câu hỏi thường gặp khi đặt quà sinh nhật dưới 400K
    - `H3`: Cần đặt trước bao nhiêu ngày để kịp sinh nhật nàng?
    - `H3`: Ngân sách dưới 400K có sẵn hộp quà không?
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, từ khóa `quà sinh nhật cho nữ`); Tham khảo cấu trúc danh mục quà theo ngân sách của Dot Dot Gem (`dotdotgem.com`) & Cara Luna (`caraluna.vn`); Thông số sản phẩm Kitten Charm (`data/content.json`).

#### Ngày 3 (Tuần 1 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm món quà sinh nhật tinh tế, hợp túi tiền, giàu cảm xúc tình bạn để tặng bạn thân nữ (bestie).
- **Từ khóa chính:** `quà sinh nhật cho bạn thân nữ`
- **Từ khóa phụ:** `tặng quà sinh nhật gì cho bạn thân nữ`, `quà sinh nhật ý nghĩa cho bestie`, `quà tặng bạn thân nữ dưới 500k`, `quà cá nhân hóa tặng bạn`, `dây chuyền đôi bạn thân`
- **Chủ đề & Định hướng viết bài:** Nhắm thẳng truy vấn `quà sinh nhật bạn thân nữ` đang tăng cuối T12 (đỉnh 49) và là Top Related Query của `quà sinh nhật cho nữ`. Nhấn mạnh ý tưởng **"diện đồ đôi/dây chuyền đôi charm chữ cái"** với ưu đãi mua 2 giảm 10% món thấp nhất. Internal link về `Twin Charm Duo` và `Seashell Whisper`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Tặng Quà Sinh Nhật Cho Bạn Thân Nữ Nên Mua Gì? 15 Gợi Ý Cực Tâm Lý
  - `H2`: Điểm khác biệt khi chọn quà cho bạn thân nữ so với người yêu
    - `H3`: Chú trọng sự thoải mái, vui vẻ và tính ứng dụng hàng ngày
    - `H3`: Khoảng ngân sách hợp lý (200K–500K) để cả hai đều vui
  - `H2`: Top quà sinh nhật cho bạn thân nữ ý nghĩa theo tính cách
    - `H3`: Nhóm bạn thân bánh bèo, thích phong cách coquette tiểu thư
    - `H3`: Nhóm bạn thân năng động, thích đồ đôi mang dấu ấn riêng
    - `H3`: Gợi ý dây chuyền đôi chữ cái với ưu đãi mua 2 giảm 10%
  - `H2`: Cách trao quà để cô bạn thân bất ngờ và nhớ mãi
    - `H3`: Ý tưởng ghi thiệp ngắn gọn, hài hước kèm charm chữ
    - `H3`: Mẹo đặt quà sớm khi chọn charm chữ A–Z Pre-order
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, từ khóa `quà sinh nhật bạn thân nữ`); PNJ Blog (`pnj.com.vn`) — cẩm nang tặng trang sức cho bạn thân; Dữ liệu ưu đãi combo Kitten Charm (`data/content.json`).

#### Ngày 4 (Tuần 1 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Commercial / Transactional — Người tìm muốn xem và chọn một mẫu vòng cổ chữ cái có thiết kế nữ tính, sang trọng, hợp đeo đi chơi lẫn đi học.
- **Từ khóa chính:** `vòng cổ chữ cái đẹp`
- **Từ khóa phụ:** `vòng cổ chữ cái nữ sang chảnh`, `dây chuyền chữ cái phong cách tiểu thư`, `vòng cổ chữ cái mạ vàng 18k`, `dây chuyền tên viết tắt`, `chọn vòng cổ theo dáng cổ`
- **Chủ đề & Định hướng viết bài:** Nhắm từ khóa `vòng cổ chữ cái` vừa đạt đỉnh **100** trên Google Trends Nhóm B cuối T12/2026. Phân biệt kiểu dáng dây (dây mì, dây bi, dây mắt mảnh) và kích thước mặt charm (18–23mm) để người mua dễ hình dung trên cổ. Internal link về `Coquette Letter Edit` và `Nova Oval Initial`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 5 Tiêu Chí Chọn Vòng Cổ Chữ Cái Đẹp, Sang Chảnh & Tôn Xương Quai Xanh
  - `H2`: Xu hướng vòng cổ chữ cái nào đang lên ngôi?
    - `H3`: Font chữ thư pháp đính đá vs chữ cái tối giản trơn
    - `H3`: Charm chữ cái phối nơ, xà cừ và pha lê hồng kiểu coquette
  - `H2`: Cách chọn vòng cổ chữ cái đẹp theo kiểu dây và kích thước mặt
    - `H3`: Dây mì mượt (Seashell) vs dây bi mảnh (Nova) vs dây mắt xích nhỏ
    - `H3`: Tỷ lệ mặt charm 18mm–23mm phù hợp với từng vóc dáng
  - `H2`: Top lựa chọn vòng cổ chữ cái dưới 400K đáng sắm nhất
    - `H3`: Coquette Letter Edit — Ngọt ngào trẻ trung
    - `H3`: Velvet Heart Letter — Nổi bật khi dự tiệc tối
  - `H2`: Lưu ý khi đặt mua vòng cổ chữ cái online
    - `H3`: Kiểm tra kỹ chữ cái A–Z và màu Gold/Silver trước khi chốt đơn
    - `H3`: Đánh giá chính sách đổi mới 3 tháng và bảo hành 6 tháng
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, từ khóa `vòng cổ chữ cái`); L'Officiel Vietnam (`lofficielvietnam.com`) — chuyên mục xu hướng trang sức chữ cái; Tài liệu thông số kỹ thuật Kitten Charm (`data/content.json`).

#### Ngày 5 (Tuần 1 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Người đã mua hoặc sắp mua muốn biết cách bảo quản dây chuyền mạ vàng 18K không bị xỉn màu để yên tâm sử dụng.
- **Từ khóa chính:** `cách bảo quản dây chuyền mạ vàng 18k`
- **Từ khóa phụ:** `bảo quản trang sức mạ vàng không xỉn màu`, `đeo trang sức mạ vàng có tắm được không`, `mẹo giữ màu dây chuyền titan`, `cách cất giữ trang sức`, `túi chống oxy hóa trang sức`
- **Chủ đề & Định hướng viết bài:** **Nâng cấp trực tiếp bài `art_3`** (`cach-bao-quan-day-chuyen-ma-vang-18k-luon-sang-bong`) từ ~130 từ lên **1.600+ từ**. Viết cực kỳ thực tế dựa trên quy tắc *"Đeo sau cùng, tháo đầu tiên"* và chính sách bảo quản của Kitten Charm. Chèn bảng "Nên làm / Không nên làm" và schema `FAQPage`. Internal link về `Seashell Whisper`, `Twin Charm Duo` và bài Ngày 49.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Bảo Quản Dây Chuyền Mạ Vàng 18K & Pha Lê Luôn Sáng Bóng Như Mới
  - `H2`: Vì sao trang sức mạ vàng 18K vẫn có thể oxy hóa theo thời gian?
    - `H3`: Tác động của mồ hôi, độ ẩm nhiệt đới và cơ địa da
    - `H3`: Hóa chất thường gặp (nước hoa, kem dưỡng, xà phòng)
  - `H2`: Quy tắc 5 bước bảo quản dây chuyền mạ vàng bền màu quanh năm
    - `H3`: Áp dụng quy tắc "Đeo sau cùng, tháo đầu tiên"
    - `H3`: Hạn chế đeo khi tắm, bơi hoặc tập thể dục ra nhiều mồ hôi
    - `H3`: Lau sạch bằng khăn khô mềm và cất kín trong túi chống oxy hóa
  - `H2`: Mẹo bảo quản riêng cho mặt xà cừ tự nhiên và đá pha lê hồng
    - `H3`: Tránh ngâm nước nóng hoặc chà xát mạnh lên mặt vỏ trai bướm trắng
    - `H3`: Cách cất giữ riêng từng sợi tránh trầy xước và rối dây
  - `H2`: Câu hỏi thường gặp về bảo quản dây chuyền mạ vàng
    - `H3`: Có nên đeo dây chuyền mạ vàng 18K khi đi ngủ không?
    - `H3`: Khi nào cần liên hệ chính sách bảo hành 6 tháng của Kitten Charm?
- **Nguồn tham khảo phù hợp:** PNJ Blog (`pnj.com.vn`) — hướng dẫn bảo quản trang sức vàng/mạ vàng; GIA (`gia.edu`) — khuyến nghị chăm sóc ngọc trai & xà cừ (Mother-of-Pearl); Chính sách bảo quản nội bộ Kitten Charm (`data/content.json`).

#### Ngày 6 (Tuần 1 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Informational / Commercial — Khám phá câu chuyện và ý nghĩa đằng sau charm chữ cái và xà cừ ánh ngọc trước khi quyết định tặng quà.
- **Từ khóa chính:** `ý nghĩa dây chuyền chữ cái`
- **Từ khóa phụ:** `tặng dây chuyền chữ cái có ý nghĩa gì`, `vì sao nên tặng trang sức cá nhân hóa`, `charm chữ cái và xà cừ`, `quà tặng mang dấu ấn riêng`, `nova oval initial`
- **Chủ đề & Định hướng viết bài:** **Nâng cấp trực tiếp bài `art_2`** (`y-nghia-charm-chu-cai-va-xa-cu-nova-oval`) từ ~120 từ lên **1.500+ từ**. Kết nối cảm xúc của chữ cái đầu tên riêng/người thương với biểu tượng tia sao Bắc Đẩu khắc trên mặt oval xà cừ. Hướng dẫn từng bước ghi chú chữ cái A–Z khi đặt hàng. Internal link về `Nova Oval Initial` và `Velvet Heart Letter`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Ý Nghĩa Dây Chuyền Chữ Cái & Xà Cừ Ánh Ngọc: Vì Sao Là Món Quà Khó Quên?
  - `H2`: Giải mã sức hút cảm xúc của dây chuyền chữ cái đầu tên
    - `H3`: Khẳng định bản sắc riêng cho chính người đeo
    - `H3`: Biểu tượng gắn kết tinh tế khi tặng người yêu hoặc bạn thân
  - `H2`: Xà cừ ánh ngọc và tia sao Bắc Đẩu mang thông điệp gì?
    - `H3`: Vẻ đẹp độc bản không mặt nào giống mặt nào của xà cừ tự nhiên
    - `H3`: Lời chúc "tỏa sáng và bình an" gửi gắm trong thiết kế Nova Oval Initial
  - `H2`: 3 trường hợp lý tưởng nhất để tặng dây chuyền chữ cái
    - `H3`: Quà sinh nhật đánh dấu cột mốc tuổi mới (18, 20, 25, 30)
    - `H3`: Quà kỷ niệm, tốt nghiệp hoặc tự thưởng cho bản thân
  - `H2`: Hướng dẫn chọn và ghi chú chữ cái A–Z tại Kitten Charm
    - `H3`: Nên chọn chữ cái tên thật, nickname hay chữ cái đầu của cả hai?
    - `H3`: Lưu ý về hộp quà sao vàng và thời gian chuẩn bị Pre-order
- **Nguồn tham khảo phù hợp:** Wikipedia (`en.wikipedia.org`) — mục *Nacre / Mother of Pearl* và lịch sử trang sức *Initial/Monogram*; ELLE Việt Nam (`elle.vn`) — ý nghĩa trang sức mang dấu ấn cá nhân; Thông số `Nova Oval Initial` (`data/content.json`).

#### Ngày 7 (Tuần 1 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Học cách phối tầng (layering) nhiều dây chuyền với nhau sao cho sang chảnh, không rối và đúng chuẩn Coquette.
- **Từ khóa chính:** `phối layer dây chuyền charm chữ cái`
- **Từ khóa phụ:** `cách đeo dây chuyền layer đẹp`, `phối choker ngọc trai với dây chuyền chữ`, `quy tắc đeo vòng cổ 2 tầng`, `phối dây chuyền kiểu tiểu thư`, `phối dây chuyền không bị rối`
- **Chủ đề & Định hướng viết bài:** **Nâng cấp trực tiếp bài `art_1`** (`bi-quyet-phoi-layer-day-chuyen-charm-chu-cai`) từ ~140 từ lên **1.700+ từ**. Giữ nguyên URL để kế thừa tín hiệu index. Đưa công thức chênh lệch **3–5cm** rõ ràng kèm gợi ý ghép đôi trực tiếp các mẫu Kitten Charm (`Coquette Letter Edit`, `Twin Charm Duo`, `Nova Oval Initial`).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Bí Quyết Phối Layer Dây Chuyền Charm Chữ Cái Chuẩn Tiểu Thư Coquette
  - `H2`: Công thức vàng để phối layer dây chuyền không bị rối và rối mắt
    - `H3`: Quy tắc chênh lệch độ dài 3–5cm (38cm choker + 40–45cm dây charm)
    - `H3`: Quy tắc 1 điểm nhấn: kết hợp dây trơn mảnh với mặt charm chủ đạo
  - `H2`: 3 công thức layering dây chuyền charm đẹp nhất theo từng dịp
    - `H3`: Combo đi trà chiều: Choker ngọc trai + Coquette Letter Edit
    - `H3`: Combo đi tiệc tối: Dây giọt lệ vàng mảnh + Twin Charm Duo hoặc Velvet Heart
    - `H3`: Combo đi làm thanh lịch: Dây trơn mảnh + Nova Oval Initial
  - `H2`: Mẹo giữ hai tầng dây chuyền luôn thẳng và nổi bật khi di chuyển
    - `H3`: Chọn độ dày sợi dây khác nhau để tạo chiều sâu
    - `H3`: Cách điều chỉnh nấc tăng đơ +5cm của Kitten Charm
  - `H2`: Câu hỏi thường gặp khi phối layer dây chuyền
    - `H3`: Có nên phối chung dây màu Gold và Silver (mixed metal) không?
    - `H3`: Dùng mẹo gì để 2 sợi dây không xoắn vào nhau?
- **Nguồn tham khảo phù hợp:** Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — cẩm nang phối trang sức layering; Who What Wear (`whowhatwear.com`) — *Necklace Layering Guide*; Thông số độ dài `40+5cm` Kitten Charm (`data/content.json`).

#### Ngày 8 (Tuần 2 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Transactional — Người đang cân nhắc mua tại Kitten Charm muốn tìm mã giảm giá, chính sách combo và quyền lợi hộp quà trước khi đặt.
- **Từ khóa chính:** `ưu đãi mua dây chuyền charm Kitten Charm`
- **Từ khóa phụ:** `mã giảm giá Kitten Charm`, `mua 2 dây chuyền giảm 10%`, `hộp quà sao vàng Kitten Charm`, `trang sức charm quận 7`, `freeship quận 7`
- **Chủ đề & Định hướng viết bài:** **Nâng cấp trực tiếp bài `art_4`** (`uu-dai-vip-mua-tu-2-day-chuyen-charm-giam-10-phan-tram`) từ ~130 từ lên **1.200+ từ**. Tách rõ ví dụ tính tiền minh họa (vd: mua 2 mẫu `340k + 380k` được giảm tự động `34k` + cách áp mã `KITTEN10`, `CHARM50`, `FREESHIPQ7`) và hé lộ waitlist 3 dòng sắp ra mắt. Internal link thẳng về `/products.html` và `/cart.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Tổng Hợp Ưu Đãi Kitten Charm: Mua 2 Giảm 10%, Mã KITTEN10 & Hộp Quà Sao Vàng
  - `H2`: Chi tiết các chương trình ưu đãi đang áp dụng
    - `H3`: Ưu đãi combo tự động: Mua từ 2 sản phẩm giảm 10% món thấp nhất
    - `H3`: Bộ mã voucher: KITTEN10, CHARM50 (đơn từ 500K) và FREESHIPQ7
  - `H2`: Ví dụ cách kết hợp mua sắm tiết kiệm nhất cho bạn thân và cặp đôi
    - `H3`: Gợi ý combo 2 dây chuyền giá ~650K (tối ưu freeship Quận 7)
    - `H3`: Gợi ý combo nhóm 3 bạn thân (vượt mốc freeship toàn quốc 990K)
  - `H2`: Quyền lợi đóng gói & chính sách khách hàng đi kèm
    - `H3`: Mặc định tặng hộp trang sức + hộp bảo vệ + túi chống oxy hóa
    - `H3`: Hé lộ BST Khuyên tai, Khuyên rốn và Vòng/Kiềng tay sắp ra mắt
- **Nguồn tham khảo phù hợp:** Cấu hình `vouchers` & `shippingConfig` chính thức của Kitten Charm (`data/content.json`).

#### Ngày 9 (Tuần 2 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Commercial / Transactional — Tìm hiểu các mẫu dây chuyền chữ cái màu vàng 18K có thiết kế bắt sáng, bền màu và mức giá hợp lý.
- **Từ khóa chính:** `dây chuyền chữ cái mạ vàng 18k`
- **Từ khóa phụ:** `dây chuyền mạ vàng thật bền màu`, `initial necklace gold 18k`, `vòng cổ chữ cái màu vàng sang chảnh`, `dây chuyền chữ cái giá bao nhiêu`, `nova oval initial`
- **Chủ đề & Định hướng viết bài:** Nhắm tín hiệu Rising `Vàng +60%` của chủ đề `dây chuyền charm`. So sánh giá trị thực của đồng/thép titan mạ vàng 18K ở mức 320–380k với Drama Queen (450–550k). Nhấn mạnh ánh vàng 18K sang trọng không bị vàng chóe rẻ tiền. Internal link về `Nova Oval Initial` và `Seashell Whisper`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dây Chuyền Chữ Cái Mạ Vàng 18K: Bảng Giá, Độ Bền & Cách Chọn Mẫu Sang Chảnh
  - `H2`: Tại sao màu vàng 18K được chuộng nhất cho dòng dây chuyền chữ cái?
    - `H3`: Sắc vàng ấm dịu mắt, dễ tôn mọi tông da châu Á
    - `H3`: Kết hợp hài hòa với đá CZ, pha lê hồng và xà cừ tự nhiên
  - `H2`: Cập nhật mặt bằng giá dây chuyền chữ cái mạ vàng tại Việt Nam 2027
    - `H3`: Phân khúc phổ thông (50K–150K) vs tầm trung thiết kế (320K–550K)
    - `H3`: Phân khúc vàng nguyên khối / bạc chế tác (1.0M–2.1M+)
  - `H2`: 3 mẫu dây chuyền chữ cái mạ vàng nổi bật tại Kitten Charm
    - `H3`: Seashell Whisper (320.000đ) — Dây mì titan mạ vàng 18K
    - `H3`: Nova Oval Initial (360.000đ) — Thanh lịch kiểu tiểu thư công sở
    - `H3`: Velvet Heart Letter (380.000đ) — Điểm nhấn đá hồng nổi bật
  - `H2`: Cách kiểm tra độ hoàn thiện của một sợi dây chuyền mạ vàng 18K
    - `H3`: Quan sát sắc độ mạ, khóa cài và mối nối chữ cái
    - `H3`: Tiêu chuẩn bảo hành và giữ màu dài lâu
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, `dây chuyền charm` Rising `Vàng +60%`); Khảo sát giá thực tế Drama Queen (`dramaqueen.vn`) & Dot Dot Gem (`dotdotgem.com`); Thông số Kitten Charm (`data/content.json`).

#### Ngày 10 (Tuần 2 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Informational / Commercial — Người mua phân vân giữa 2 biến thể **Gold** và **Silver** trên trang sản phẩm Kitten Charm, cần tư vấn nhanh theo undertone da.
- **Từ khóa chính:** `chọn màu dây chuyền gold hay silver`
- **Từ khóa phụ:** `nên đeo dây chuyền vàng hay bạc`, `chọn màu trang sức theo tone da`, `dây chuyền vàng hợp da gì`, `dây chuyền bạc hợp da nào`, `undertone ấm lạnh`
- **Chủ đề & Định hướng viết bài:** Hỗ trợ trực tiếp bước chọn màu (`Gold` / `Silver`) trên 5 SKU của Kitten Charm. Đưa bài test nhanh mạch máu cổ tay (xanh lá → ấm/Gold, xanh dương/tím → lạnh/Silver, trung tính → cả hai). Nhấn mạnh chủ đề `Bạc (+130%)` và `Vàng (+60%)` đều tăng. Internal link về cả 5 SKU và `products.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Nên Chọn Dây Chuyền Màu Gold Hay Silver? Bí Quyết Chọn Theo Tone Da Cực Chuẩn
  - `H2`: Cách xác định nhanh undertone da của bạn trong 30 giây
    - `H3`: Kiểm tra màu mạch máu ở cổ tay dưới ánh sáng tự nhiên
    - `H3`: Phân biệt da Warm, Cool và Neutral undertone
  - `H2`: Màu Gold hay Silver hợp với bạn và phong cách trang phục?
    - `H3`: Khi nào nên chọn dây chuyền màu Gold?
    - `H3`: Khi nào nên chọn dây chuyền màu Silver?
    - `H3`: Bảng gợi ý nhanh chọn màu theo dịp tặng quà
  - `H2`: Gợi ý biến thể Gold & Silver đẹp nhất cho từng mẫu Kitten Charm
    - `H3`: Coquette Letter Edit & Velvet Heart Letter (ngọt ngào ấm áp vs kiêu kỳ lạnh)
    - `H3`: Nova Oval Initial & Seashell Whisper (ánh ngọc hợp cả 2 tông)
- **Nguồn tham khảo phù hợp:** Vogue (`vogue.com`) & Who What Wear (`whowhatwear.com`) — hướng dẫn chọn kim loại theo *skin undertone*; Google Trends Việt Nam (`Bạc +130%`, `Vàng +60%`); Dữ liệu biến thể Gold/Silver Kitten Charm (`data/content.json`).

#### Ngày 11 (Tuần 2 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Informational / Commercial — Người mua (chủ yếu là nam hoặc người yêu) tìm hiểu thông điệp tâm lý đằng sau việc tặng dây chuyền trước khi mua.
- **Từ khóa chính:** `tặng dây chuyền cho bạn gái có ý nghĩa gì`
- **Từ khóa phụ:** `ý nghĩa tặng dây chuyền sinh nhật`, `có nên tặng dây chuyền cho người yêu`, `tặng dây chuyền trái tim có ý nghĩa gì`, `thông điệp quà trang sức`, `giải mã quà tặng sinh nhật`
- **Chủ đề & Định hướng viết bài:** Dẫn dắt cảm xúc từ lý do tại sao dây chuyền nằm sát trái tim → giải mã 4 biểu tượng có sẵn trong BST Kitten Charm (trái tim, nơ, ngôi sao, vỏ sò xà cừ). Kết bài bằng gợi ý mẫu + lời nhắn viết thiệp. Internal link về `Velvet Heart Letter` và `Coquette Letter Edit`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Tặng Dây Chuyền Cho Bạn Gái Có Ý Nghĩa Gì? Giải Mã 6 Thông Điệp Tình Yêu
  - `H2`: Vì sao dây chuyền là biểu tượng tình cảm đặc biệt nhất?
    - `H3`: Vị trí ôm sát cổ và gần trái tim
    - `H3`: Món quà lưu giữ kỷ niệm đồng hành mỗi ngày
  - `H2`: Giải mã ý nghĩa từng kiểu mặt dây chuyền khi tặng người yêu
    - `H3`: Mặt trái tim pha lê hồng — Tình yêu ngọt ngào, trân trọng
    - `H3`: Mặt charm nơ mềm mại — Sự dịu dàng và nâng niu như công chúa
    - `H3`: Mặt xà cừ ánh sao & chữ cái A–Z — Độc nhất và chúc nàng luôn tỏa sáng
  - `H2`: Có nên tặng dây chuyền cho bạn gái mới quen không?
    - `H3`: Thời điểm nào tặng dây chuyền tinh tế và không gây áp lực?
    - `H3`: Mẹo tự tay cài dây chuyền giúp tăng điểm lãng mạn
- **Nguồn tham khảo phù hợp:** PNJ Blog (`pnj.com.vn`) — bài viết về *Ý nghĩa của việc tặng dây chuyền*; ELLE Việt Nam (`elle.vn`) — chuyên mục văn hóa quà tặng trang sức; Bộ sưu tập Kitten Charm (`data/content.json`).

#### Ngày 12 (Tuần 2 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Người đang yêu tìm kiếm giải pháp quà sinh nhật tinh tế, đúng gu nữ giới mà không cần mất quá nhiều công sức chọn size.
- **Từ khóa chính:** `quà tặng sinh nhật cho người yêu nữ tinh tế`
- **Từ khóa phụ:** `quà sinh nhật cho bạn gái mới quen`, `quà sinh nhật ghi điểm với bạn gái`, `cách chọn quà sinh nhật đúng gu nàng`, `hộp quà trang sức nữ`, `quà tặng kèm thiệp viết tay`
- **Chủ đề & Định hướng viết bài:** Nhắm thẳng từ khóa liên quan hàng đầu của `quà tặng sinh nhật bạn gái` (đỉnh 100 T10). Xây dựng **"Công thức 3 bước chọn quà đúng gu nàng"**: quan sát phụ kiện nàng hay đeo → chọn mẫu charm tương ứng → hoàn thiện bằng hộp quà & thiệp. Internal link về `Velvet Heart Letter`, `Nova Oval Initial` và trang giỏ hàng.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Bí Quyết Chọn Quà Tặng Sinh Nhật Cho Người Yêu Nữ Tinh Tế Khiến Nàng Tan Chảy
  - `H2`: 3 bước quan sát nhỏ giúp bạn đoán đúng 90% gu quà của nàng
    - `H3`: Nhìn tủ đồ và tông màu váy nàng yêu thích (pastel, trắng hay đen)
    - `H3`: Xem nàng hay đeo phụ kiện vàng hay bạc hàng ngày
  - `H2`: Top gợi ý quà sinh nhật tinh tế theo từng giai đoạn yêu
    - `H3`: Mới quen 1–3 tháng: Nhẹ nhàng với Seashell Whisper hoặc Coquette Letter Edit
    - `H3`: Yêu lâu & kỷ niệm: Lãng mạn với Velvet Heart Letter hoặc combo 2 charm
  - `H2`: 4 sai lầm phổ biến khiến món quà đắt tiền vẫn bị mất điểm
    - `H3`: Quên hộp quà, túi đựng hoặc chọn sai kích cỡ trang phục/giày
    - `H3`: Mua sát giờ sinh nhật khiến lỡ mất quà cá nhân hóa
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, `quà tặng sinh nhật bạn gái`); Tham chiếu blog tư vấn quà tặng Cara Luna (`caraluna.vn`); Thông tin hộp quà & ghi chú thiệp Kitten Charm (`data/content.json`).

#### Ngày 13 (Tuần 2 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Commercial / Transactional — Tìm mẫu dây chuyền có biểu tượng chiếc nơ theo đúng xu hướng coquette đang thịnh hành.
- **Từ khóa chính:** `dây chuyền nơ coquette`
- **Từ khóa phụ:** `dây chuyền nơ đính đá`, `vòng cổ charm nơ tiểu thư`, `dây chuyền nơ kết hợp chữ cái`, `phụ kiện nơ nữ tính`, `coquette letter edit`
- **Chủ đề & Định hướng viết bài:** Nhắm trực tiếp sản phẩm `Coquette Letter Edit` (đang có thời gian đọc trung bình cao nhất GA4: **6 phút 24 giây**!) và từ khóa `dây chuyền nơ` (đỉnh 23 T12). Phân tích vì sao chiếc nơ mảnh `20×13mm` phối trái tim hồng & chữ cái lại dễ phối hơn nơ bản to. Internal link về `/san-pham/coquette-letter-edit`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dây Chuyền Nơ Coquette: Món Phụ Kiện Nhỏ Khiến Mọi Outfit Hóa Tiểu Thư
  - `H2`: Biểu tượng chiếc nơ trong trào lưu Coquette Aesthetic hiện đại
    - `H3`: Từ ruy băng cổ điển Rococo đến trang sức kim loại mảnh sang chảnh
    - `H3`: Cách đeo dây chuyền nơ ngọt ngào mà không bị trẻ con hay sến
  - `H2`: Cận cảnh thiết kế Coquette Letter Edit tại Kitten Charm
    - `H3`: Tỷ lệ charm nơ 20×13mm, trái tim pha lê hồng cắt facet và chữ cái A–Z
    - `H3`: Chất liệu đồng thân thiện môi trường mạ vàng thật & dây 40+5cm
  - `H2`: 3 cách phối đồ đẹp nhất với dây chuyền nơ coquette
    - `H3`: Phối váy trắng cổ vuông hoặc áo blouse tay bồng
    - `H3`: Phối layering cùng choker ngọc trai ôm cổ
  - `H2`: Câu hỏi thường gặp khi mua dây chuyền nơ coquette
    - `H3`: Nơ kim loại có dễ vướng tóc hoặc quần áo không?
    - `H3`: Có đủ chữ cái A–Z và 2 màu Gold/Silver không?
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) — bài viết về biểu tượng chiếc nơ trong *Coquette Core*; Harper's Bazaar Việt Nam (`bazaarvietnam.vn`); Thông số `Coquette Letter Edit` (`data/content.json`).

#### Ngày 14 (Tuần 2 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Commercial / Transactional — Tìm dây chuyền mặt xà cừ tự nhiên ánh ngũ sắc mang nét sang nhẹ, khác biệt so với mặt trơn thông thường.
- **Từ khóa chính:** `dây chuyền mặt xà cừ ánh ngọc`
- **Từ khóa phụ:** `dây chuyền xà cừ tự nhiên`, `vòng cổ vỏ trai bướm trắng`, `mặt dây chuyền mother of pearl`, `trang sức ánh ngọc sang chảnh`, `seashell whisper`
- **Chủ đề & Định hướng viết bài:** Ngách cạnh tranh rất thấp nhưng biên lợi nhuận chuyển đổi cao. Giải thích vẻ đẹp ánh ngũ sắc tự nhiên dưới nắng của vỏ trai bướm trắng, minh bạch lưu ý mặt sau cắt thủ công để tạo lòng tin tuyệt đối. Internal link về `Seashell Whisper` và `Nova Oval Initial`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dây Chuyền Mặt Xà Cừ Ánh Ngọc: Vẻ Đẹp Độc Bản Cho Nàng Yêu Sự Thanh Lịch
  - `H2`: Sức hút khó cưỡng của xà cừ tự nhiên (White Mother-of-Pearl)
    - `H3`: Hiệu ứng ánh ngũ sắc thay đổi dịu mắt dưới từng góc sáng
    - `H3`: Vì sao xà cừ cực kỳ tôn làn da châu Á?
  - `H2`: Hai thiết kế dây chuyền xà cừ chữ cái nổi bật tại Kitten Charm
    - `H3`: Seashell Whisper (320.000đ) — Vỏ sò trai bướm trắng kiểu Mermaid Glow
    - `H3`: Nova Oval Initial (360.000đ) — Mặt oval khắc tia sao sang chảnh
  - `H2`: Lưu ý quan trọng để chọn và đeo trang sức xà cừ tự nhiên bền đẹp
    - `H3`: Hiểu đúng về dấu vết tự nhiên nhẹ ở mặt sau vỏ trai cắt thủ công
    - `H3`: Nguyên tắc tránh nước hoa và cất giữ riêng chống trầy bề mặt
- **Nguồn tham khảo phù hợp:** GIA (`gia.edu`) — chuyên mục *Mother-of-Pearl / Nacre*; Thông số & `craftNote` của `Seashell Whisper` và `Nova Oval Initial` (`data/content.json`).

#### Ngày 15 (Tuần 3 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Commercial / Transactional — Tìm kiếm mẫu dây chuyền mặt trái tim đá hồng ngọt ngào, sang chảnh để tặng người yêu hoặc diện tiệc.
- **Từ khóa chính:** `dây chuyền trái tim pha lê hồng`
- **Từ khóa phụ:** `dây chuyền tim hồng đính đá`, `vòng cổ trái tim tiểu thư`, `dây chuyền halo trái tim`, `mặt dây chuyền pha lê hồng ngọt ngào`, `velvet heart letter`
- **Chủ đề & Định hướng viết bài:** Tập trung đẩy best-seller **`Velvet Heart Letter` (380k, 165 reviews, 7 views GA4)**. Nổi bật chi tiết vòng halo đính đá tựa hành tinh lấp lánh + chữ cái thư pháp + mặt 23mm nổi bật trong hộp quà sao vàng. Internal link về `/san-pham/velvet-heart-letter` và `Twin Charm Duo`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dây Chuyền Trái Tim Pha Lê Hồng: Điểm Nhấn Ngọt Ngào Chuẩn "Signature Gift"
  - `H2`: Tại sao mặt dây chuyền trái tim đá hồng luôn đứng đầu danh sách quà tặng?
    - `H3`: Sắc hồng pastel tôn vẻ nữ tính, trẻ trung và bắt sáng dưới đèn tiệc
    - `H3`: Thiết kế vòng halo giúp mặt đá trông sâu và rực rỡ hơn
  - `H2`: Khám phá Velvet Heart Letter (380.000đ) — Mẫu quà tặng nổi bật nhất
    - `H3`: Kích thước mặt 23mm kết hợp chữ cái thư pháp đính zircon
    - `H3`: Trải nghiệm mở hộp quà sao vàng đầy bất ngờ
  - `H2`: Phối đồ cùng dây chuyền trái tim pha lê hồng cực xinh
    - `H3`: Váy trễ vai/cổ tim đi tiệc tối hoặc kỷ niệm ngày yêu
    - `H3`: Gợi ý kết hợp với Twin Charm Duo cho những buổi dạo phố
- **Nguồn tham khảo phù hợp:** Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — xu hướng trang sức *Pink Glam & Heart Motif*; Thông số `Velvet Heart Letter` (`data/content.json`).

#### Ngày 16 (Tuần 3 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Người mua (học sinh, sinh viên, người trẻ) muốn gợi ý quà sinh nhật cho nữ ngân sách gọn 300k–350k mà vẫn lịch sự, ý nghĩa.
- **Từ khóa chính:** `gợi ý quà sinh nhật cho nữ dưới 350k`
- **Từ khóa phụ:** `quà sinh nhật nữ giá học sinh sinh viên`, `quà sinh nhật nữ 300k ý nghĩa`, `mua quà sinh nhật nữ dưới 400k`, `quà tặng có hộp đẹp`, `seashell whisper`
- **Chủ đề & Định hướng viết bài:** Nhắm thẳng Rising keyword **`gợi ý quà sinh nhật cho nữ` (+40%)** trên Google Trends. Đặt trọng tâm vào `Seashell Whisper` (320k), `Coquette Letter Edit` (340k), `Twin Charm Duo` (350k) kèm hộp quà tặng sẵn + mã `KITTEN10` (giảm còn dưới 320k!). Internal link về 3 SKU này.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 10+ Gợi Ý Quà Sinh Nhật Cho Nữ Dưới 350K Xinh Xắn, Hợp Ví Sinh Viên
  - `H2`: Làm sao chọn quà dưới 350K vẫn thể hiện sự chu đáo tối đa?
    - `H3`: Tránh đồ đại trà dễ quên, ưu tiên quà mang tên hoặc chữ cái riêng
    - `H3`: Tận dụng ưu đãi KITTEN10 để đưa đơn 340K–380K về vùng ~310K–340K
  - `H2`: Danh sách quà sinh nhật dưới 350K được con gái yêu thích nhất
    - `H3`: Dây chuyền charm chữ cái A–Z (Seashell Whisper 320K, Coquette 340K, Twin 350K)
    - `H3`: Sáp thơm, bình nước pastel, phụ kiện tóc ruy băng và gương cầm tay
  - `H2`: Mẹo kết hợp combo quà tặng nhỏ nhưng ghi điểm lớn
    - `H3`: Ghép 1 sợi dây chuyền + 1 bó hoa baby khô hoặc bánh cupcake mini
    - `H3`: Đừng quên ghi chú lời chúc sinh nhật khi chốt đơn
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, Rising `gợi ý quà sinh nhật cho nữ +40%`); Bảng giá & mã giảm giá `KITTEN10` Kitten Charm (`data/content.json`).

#### Ngày 17 (Tuần 3 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Commercial / Transactional — Tìm kiếm mẫu dây chuyền đôi dành cho bạn thân nữ có thể khắc/chọn chữ cái riêng của hai đứa.
- **Từ khóa chính:** `dây chuyền đôi bạn thân charm chữ`
- **Từ khóa phụ:** `dây chuyền bestie chữ cái`, `vòng cổ đôi bạn thân nữ`, `dây chuyền tặng hội bạn thân`, `mua 2 dây chuyền giảm giá`, `twin charm duo`
- **Chủ đề & Định hướng viết bài:** Nhắm thẳng góc bán hàng tăng AOV: **Mua 2 giảm 10% món thấp nhất + Freeship Q7 từ 500k**. Dùng `Twin Charm Duo` (350k) làm tâm điểm và gợi ý 2 cách phối đôi: giống mẫu khác chữ cái, hoặc khác mẫu cùng tone Gold/Silver. Internal link về `/san-pham/twin-charm-duo` và `/cart.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dây Chuyền Đôi Bạn Thân Charm Chữ: 5 Cách Chọn Mẫu Đúng Gu & Tiết Kiệm Nhất
  - `H2`: Vì sao hội bạn thân nữ mê mẩn dây chuyền đôi chữ cái A–Z?
    - `H3`: Vật kỷ niệm dễ mang theo mỗi ngày hơn áo nhóm hay nhẫn đôi
    - `H3`: Đeo chữ cái của chính mình hay đeo chữ cái của cô bạn thân?
  - `H2`: 3 gợi ý ghép đôi dây chuyền đẹp nhất tại Kitten Charm
    - `H3`: Cặp Twin Charm Duo — Sparkle Duo sinh ra cho bestie
    - `H3`: Cặp Coquette Letter Edit + Velvet Heart Letter (tone hồng – nơ đồng điệu)
    - `H3`: Cặp Nova Oval Initial + Seashell Whisper (hội bạn thích xà cừ sang nhẹ)
  - `H2`: Mẹo đặt 2–3 sợi để hưởng trọn ưu đãi combo giảm 10% và freeship
    - `H3`: Cách tính nhanh giá combo 2 sợi tại giỏ hàng
    - `H3`: Lưu ý ghi chú xin thêm hộp quà riêng khi mua nhiều sản phẩm
- **Nguồn tham khảo phù hợp:** Chính sách đóng gói & combo giảm 10% món thấp nhất của Kitten Charm (`data/content.json`); ELLE Việt Nam (`elle.vn`) — xu hướng *friendship jewelry*.

#### Ngày 18 (Tuần 3 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm quà Valentine 14/2 lãng mạn, nữ tính, giá hợp lý để tặng bạn gái sớm trước mùa cao điểm.
- **Từ khóa chính:** `quà valentine cho bạn gái phong cách tiểu thư`
- **Từ khóa phụ:** `quà 14/2 ý nghĩa cho bạn gái`, `tặng dây chuyền ngày valentine`, `quà valentine dưới 500k cho nữ`, `hộp quà valentine ngọt ngào`, `valentine 2027`
- **Chủ đề & Định hướng viết bài:** **Bài chiến lược đón đỉnh mùa vụ Tháng 2!** Trên Google Trends, cả `coquette` (đỉnh 100 tuần `15/02`) lẫn `vòng tay charm` (đỉnh 100 tuần `08/02`) đều bùng nổ dịp Valentine. Đăng sớm để Google kịp index 3–4 tuần trước 14/2. Nhấn mạnh đặt Pre-order **trước 28/01** để kịp nhận quà. Internal link về `Velvet Heart Letter`, `Coquette Letter Edit`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Valentine 14/2 Cho Bạn Gái Phong Cách Tiểu Thư: 7 Gợi Ý Dưới 500K Cực Ngọt
  - `H2`: Xu hướng quà Valentine năm nay: Ngọt ngào, lấp lánh & mang dấu ấn riêng
    - `H3`: Vì sao thẩm mỹ Coquette và sắc hồng pastel lên ngôi dịp 14/2?
    - `H3`: Lợi thế của quà trang sức chữ cái so với socola và hoa tươi
  - `H2`: Top 5 mẫu dây chuyền Kitten Charm hoàn hảo cho đêm hẹn hò Valentine
    - `H3`: Velvet Heart Letter (380K) — Trái tim pha lê hồng lãng mạn nhất
    - `H3`: Coquette Letter Edit (340K) — Dành cho nàng mê nơ tiểu thư
    - `H3`: Twin Charm Duo (350K) — Khi muốn ghép chữ cái của cả hai
  - `H2`: Lịch đặt quà Valentine không lo trễ hẹn (lưu ý Pre-order 10–15 ngày)
    - `H3`: Mốc thời gian lý tưởng để đặt charm chữ cái A–Z trước 14/2
    - `H3`: Gợi ý lời chúc ngắn ghi thiệp Valentine cho nàng
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, đỉnh `coquette` & `vòng tay charm` tháng 2); Tham chiếu chiến dịch quà Valentine của Cara Luna (`caraluna.vn`) & Gix Jewel (`gixjewel.com`); Dữ liệu Kitten Charm (`data/content.json`).

#### Ngày 19 (Tuần 3 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm kiếm ý tưởng quà 8/3 tinh tế cho bạn gái, bạn thân hoặc chị em gái dưới 400k.
- **Từ khóa chính:** `quà 8/3 cho bạn gái và bạn thân nữ`
- **Từ khóa phụ:** `quà quốc tế phụ nữ dưới 400k`, `tặng dây chuyền ngày 8/3`, `gợi ý quà 8/3 tinh tế cho nàng`, `mua quà 8/3 giao nhanh TP.HCM`, `hộp quà 8/3 nữ tính`
- **Chủ đề & Định hướng viết bài:** **Bài chiến lược đón đỉnh mùa vụ đầu Tháng 3!** `dây chuyền bạc nữ` đạt đỉnh **60** và `vòng tay charm` đạt đỉnh **100** tuần `01/03/2026`. Phân chia rõ gợi ý tặng bạn gái vs bạn thân nữ vs chị/em gái. Nhắc lịch đặt trước 22/02 cho đơn Pre-order. Internal link về `Nova Oval Initial`, `Seashell Whisper`, `Velvet Heart Letter`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà 8/3 Cho Bạn Gái & Bạn Thân Nữ Dưới 400K: Tinh Tế, Không Sợ Đụng Hàng
  - `H2`: Chọn quà Quốc tế Phụ nữ 8/3 sao cho vừa đúng gu vừa ý nghĩa?
    - `H3`: Ngân sách dưới 400K nhưng vẫn có hộp quà sang trọng
    - `H3`: Bí quyết chọn màu Gold/Silver theo phong cách hàng ngày của nàng
  - `H2`: Gợi ý mẫu dây chuyền charm chữ cái tặng 8/3 theo từng đối tượng
    - `H3`: Tặng bạn gái: Velvet Heart Letter hoặc Coquette Letter Edit
    - `H3`: Tặng bạn thân nữ: Twin Charm Duo (ưu đãi mua 2 giảm 10%)
    - `H3`: Tặng chị/em gái đi làm: Nova Oval Initial thanh lịch
  - `H2`: Lưu ý thời gian đặt hàng & mẹo giao nhanh khu vực TP.HCM
    - `H3`: Đặt trước 12–15 ngày nếu chọn Pre-order chữ cái theo tên
    - `H3`: Cách kiểm tra đơn hàng và nhận freeship nội thành Quận 7
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, đỉnh `dây chuyền bạc nữ` & `vòng tay charm` đầu T3); Cara Luna Blog (`caraluna.vn`) — tham chiếu cách phân loại quà 8/3; Thông số Kitten Charm (`data/content.json`).

#### Ngày 20 (Tuần 3 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Informational / Commercial — Người mua băn khoăn dây chuyền dài `40+5cm` sẽ rơi vào vị trí nào trên cổ trước khi đặt hàng online.
- **Từ khóa chính:** `cách chọn độ dài dây chuyền nữ 40+5cm`
- **Từ khóa phụ:** `kích thước dây chuyền nữ chuẩn`, `dây chuyền 40cm dài đến đâu`, `dây chuyền nằm ngay xương quai xanh`, `bảng đo size dây chuyền`, `dây tăng đơ 5cm`
- **Chủ đề & Định hướng viết bài:** Học thế mạnh `/blogs/huong-dan-do-size` của **Gix Jewel**! Toàn bộ 5 SKU của Kitten Charm đều dùng chuẩn **`40+5cm`**. Giải thích trực quan từng độ dài (35–38cm choker, 40cm xương quai xanh, 45cm dưới xương quai xanh) và cách tự đo bằng thước dây/sợi chỉ tại nhà. Internal link về cả 5 SKU.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Chọn Độ Dài Dây Chuyền Nữ: Vì Sao Chuẩn 40+5cm Tôn Cổ Đẹp Nhất?
  - `H2`: Bảng tra cứu độ dài dây chuyền nữ phổ biến (35cm – 55cm)
    - `H3`: Dây Choker 35–38cm ôm sát cổ kiểu cổ điển
    - `H3`: Dây Princess 40–45cm — Tỷ lệ vàng tôn xương quai xanh
    - `H3`: Dây Matinee 50–55cm dành cho áo cổ cao hoặc layering dài
  - `H2`: Hướng dẫn tự đo vòng cổ chọn size dây chuyền tại nhà trong 2 phút
    - `H3`: Đo bằng sợi chỉ mềm và thước kẻ thẳng
    - `H3`: Cách chọn nấc tăng đơ +5cm linh hoạt theo từng kiểu cổ áo
  - `H2`: Độ dài 40+5cm của Kitten Charm phù hợp với dáng người nào?
    - `H3`: Nữ gầy cổ mảnh vs nữ đầy đặn chọn nấc cài thế nào?
    - `H3`: Mẹo phối tầng khi cả 2 dây đều có tăng đơ 40+5cm
- **Nguồn tham khảo phù hợp:** GIA (`gia.edu`) / Tài liệu chuẩn độ dài dây chuyền quốc tế (*Necklace Length Guide*); Tham chiếu cấu trúc trang hướng dẫn đo size của Gix Jewel (`gixjewel.com`); Thông số dây `40+5cm` Kitten Charm (`data/content.json`).

#### Ngày 21 (Tuần 3 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm kiếm dòng quà sinh nhật có tính cá nhân hóa cao, độc nhất để người nhận cảm thấy mình đặc biệt.
- **Từ khóa chính:** `quà sinh nhật cá nhân hóa cho nữ`
- **Từ khóa phụ:** `trang sức cá nhân hóa theo tên`, `quà tặng độc nhất cho bạn gái`, `quà sinh nhật theo chữ cái đầu`, `quà tặng ý nghĩa không đụng hàng`, `quà tặng khắc tên giá mềm`
- **Chủ đề & Định hướng viết bài:** Khai thác trực diện USP mạnh nhất của Kitten Charm ("sản phẩm theo tính cá nhân hóa, theo tên chữ cái đầu"). Giải thích vì sao quà cá nhân hóa tạo cảm xúc mạnh gấp nhiều lần quà tiêu dùng nhanh. So sánh 4 hình thức cá nhân hóa phổ biến (chữ cái A–Z, khắc tên, ảnh in, thêu chữ). Internal link về `/products.html` và 5 SKU.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Sinh Nhật Cá Nhân Hóa Cho Nữ: Xu Hướng Tặng Quà "Độc Bản" Khiến Nàng Nhớ Mãi
  - `H2`: Sức mạnh tâm lý đằng sau món quà cá nhân hóa theo tên
    - `H3`: Cho thấy bạn đã dành thời gian suy nghĩ riêng cho người nhận
    - `H3`: Khó bị trùng lặp và mang giá trị kỷ niệm bền lâu
  - `H2`: 4 kiểu quà sinh nhật cá nhân hóa được phụ nữ 16–35 ưa chuộng nhất
    - `H3`: Dây chuyền charm chữ cái đầu A–Z (nhỏ gọn, sang chảnh, đeo hàng ngày)
    - `H3`: Vật dụng khắc tên, nước hoa khắc chữ và album ảnh kỷ niệm
  - `H2`: Chọn charm chữ cái cá nhân hóa thế nào tại Kitten Charm?
    - `H3`: Phối hợp 3 yếu tố: Mẫu charm + Màu Gold/Silver + Chữ cái A–Z
    - `H3`: Hoàn thiện trải nghiệm cá nhân hóa bằng thiệp chúc mừng riêng
- **Nguồn tham khảo phù hợp:** Harvard Business Review / Tài liệu tâm lý học quà tặng (*gift personalization*); ELLE Việt Nam (`elle.vn`) — xu hướng *personalized jewelry*; Mô hình sản phẩm Kitten Charm (`data/content.json`).

#### Ngày 22 (Tuần 4 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Informational / Commercial — Người mua tìm ý nghĩa chữ cái đầu tên của mình hoặc người yêu (nhóm A–H) khi chọn mua dây chuyền chữ cái.
- **Từ khóa chính:** `ý nghĩa các chữ cái A đến H trên dây chuyền`
- **Từ khóa phụ:** `chữ cái A B C D E F G H tên tiếng Việt`, `chọn dây chuyền chữ cái cho tên Anh Bảo Chi`, `charm chữ cái theo tên người yêu`, `dây chuyền chữ A đẹp`, `dây chuyền chữ H`
- **Chủ đề & Định hướng viết bài:** Series 3 bài long-tail cực dễ leo Top 1 (chưa đối thủ nào làm riêng cho tên nữ Việt Nam!). Bao phủ tên phổ biến: *Anh, Ánh, Bảo, Bích, Chi, Châu, Duyên, Dung, Giang, Hà, Hân, Huyền, Hương...*. Đề xuất nhanh mẫu hợp từng tính cách và link về 5 SKU.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Ý Nghĩa Các Chữ Cái A–H Trên Dây Chuyền Charm: Chọn Quà Đúng Tên Nàng
  - `H2`: Khám phá thông điệp riêng của nhóm chữ cái A, B, C, D
    - `H3`: Chữ A (Anh, Ánh, An) & Chữ B (Bảo, Bích) — Tỏa sáng và nâng niu
    - `H3`: Chữ C (Chi, Châu) & Chữ D (Duyên, Dung) — Dịu dàng và thanh lịch
  - `H2`: Khám phá thông điệp riêng của nhóm chữ cái E, F, G, H
    - `H3`: Chữ E, F — Cá tính hiện đại cho biệt danh tiếng Anh
    - `H3`: Chữ G (Giang, Giao) & Chữ H (Hà, Hân, Huyền, Hương) — Duyên dáng, sâu sắc
  - `H2`: Gợi ý mẫu dây chuyền Kitten Charm đẹp nhất cho nhóm chữ cái A–H
    - `H3`: Kết hợp dáng chữ cái thư pháp đính đá trên nền Gold & Silver
    - `H3`: Cách ghi chú chữ cái khi đặt Pre-order tại giỏ hàng
- **Nguồn tham khảo phù hợp:** Tài liệu ý nghĩa chữ cái & tên Việt Nam phổ biến (Tổng hợp văn hóa ngôn ngữ); Bảng tồn kho đủ 26 chữ cái A–Z của Kitten Charm (`data/content.json`).

#### Ngày 23 (Tuần 4 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Informational / Commercial — Người mua tìm ý nghĩa chữ cái đầu tên nhóm K–N (tên cực phổ biến ở Việt Nam: Linh, Mai, My, Ngọc, Nhi, Ngân...).
- **Từ khóa chính:** `ý nghĩa các chữ cái K đến N trên dây chuyền`
- **Từ khóa phụ:** `dây chuyền chữ K L M N đẹp`, `tặng dây chuyền chữ L M N cho bạn gái`, `charm chữ cái cho tên Linh Mai Ngọc Nhi`, `mặt dây chuyền chữ K`, `dây chuyền chữ M`
- **Chủ đề & Định hướng viết bài:** Phần 2 trong series A–Z tên Việt Nam — chứa các chữ cái bán chạy nhất thị trường (`L`, `M`, `N`, `K`, `H`). Tối ưu ví dụ trực tiếp cho tên nữ hay tặng quà nhất (*Khánh, Linh, Lan, Mai, My, Minh, Ngọc, Ngân, Nhi, Như...*). Internal link về `Coquette Letter Edit`, `Velvet Heart Letter`, bài Ngày 22 & 24.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Ý Nghĩa Các Chữ Cái K–N Trên Dây Chuyền: Quà Tặng Dành Riêng Cho Nàng Linh, Mai, Ngọc, Nhi
  - `H2`: Nhóm chữ cái K và L — Kiêu kỳ và lấp lánh
    - `H3`: Chữ K (Khánh, Kim, Kiều) — Rạng rỡ, tự tin
    - `H3`: Chữ L (Linh, Lan, Ly) — Trong trẻo, thông minh và tinh tế
  - `H2`: Nhóm chữ cái M và N — Ngọt ngào và nữ tính
    - `H3`: Chữ M (Mai, My, Minh) — Duyên dáng và ấm áp
    - `H3`: Chữ N (Ngọc, Ngân, Nhi, Như, Nguyên) — Quý giá và dịu dàng
  - `H2`: Nên chọn mẫu charm nào để chữ K, L, M, N nổi bật nhất?
    - `H3`: Charm nơ Coquette Letter Edit cho tên Linh, My, Nhi
    - `H3`: Charm oval xà cừ Nova Oval Initial cho tên Khánh, Mai, Ngọc
- **Nguồn tham khảo phù hợp:** Tài liệu văn hóa tên gọi Việt Nam & *Monogram Jewelry Traditions* (Wikipedia `en.wikipedia.org`); Bảng tùy chọn A–Z Kitten Charm (`data/content.json`).

#### Ngày 24 (Tuần 4 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Informational / Commercial — Người mua tìm ý nghĩa chữ cái đầu tên nhóm P–Z (Phương, Quỳnh, Thảo, Trang, Thư, Uyên, Vy, Yến...).
- **Từ khóa chính:** `ý nghĩa các chữ cái P đến Z trên dây chuyền`
- **Từ khóa phụ:** `dây chuyền chữ P Q R S T V Y Z`, `chọn charm chữ cho tên Phương Quỳnh Thảo Vy`, `dây chuyền chữ T đẹp`, `mặt dây chuyền chữ V`, `dây chuyền chữ Q`
- **Chủ đề & Định hướng viết bài:** Hoàn thiện trọn bộ 26 chữ cái A–Z để tạo **Internal Link Loop (22 ↔ 23 ↔ 24 ↔ Ngày 1)**. Bao phủ cả chữ cái đặc biệt/nickname tiếng Anh (`Q`, `R`, `S`, `W`, `X`, `Z` — gợi ý luôn ví dụ thực tế khách đặt chữ `Z` như đơn hàng mẫu trong hệ thống!). Internal link về cả 5 SKU.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Ý Nghĩa Các Chữ Cái P–Z Trên Dây Chuyền Charm: Bí Quyết Chọn Quà Độc Nhất Cho Nàng
  - `H2`: Nhóm chữ cái P, Q, R, S — Tinh tế và khác biệt
    - `H3`: Chữ P (Phương, Phượng) & Chữ Q (Quỳnh, Quyên)
    - `H3`: Chữ R, S (Sang, Sương & biệt danh tiếng Anh)
  - `H2`: Nhóm chữ cái T, U, V, Y, Z — Dịu dàng, may mắn và cá tính
    - `H3`: Chữ T (Thảo, Trang, Thư, Tâm) & Chữ U (Uyên)
    - `H3`: Chữ V (Vy, Vân), Chữ Y (Yến, Ý) và nhóm W, X, Z phá cách
  - `H2`: Mẹo chọn 2 chữ cái kết hợp cho dây chuyền đôi cặp đôi / bạn thân
    - `H3`: Ghép chữ cái đầu tên của hai người trên 2 sợi Twin Charm Duo
    - `H3`: Đặt hàng sớm đủ 26 chữ cái A–Z tại Kitten Charm
- **Nguồn tham khảo phù hợp:** Tài liệu văn hóa tên gọi Việt Nam & biểu tượng chữ cái *Initial Necklace* (Elle `elle.vn`); Danh mục đủ 26 chữ cái A–Z Kitten Charm (`data/content.json`).

#### Ngày 25 (Tuần 4 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Informational / Transactional — Khách hàng ngại thời gian Pre-order 10–15 ngày, muốn hiểu rõ quy trình, sự đảm bảo và mẹo đặt đúng hẹn sinh nhật.
- **Từ khóa chính:** `đặt trước pre-order dây chuyền charm chữ cái`
- **Từ khóa phụ:** `pre-order trang sức chữ cái mất bao lâu`, `cách đặt dây chuyền chữ cái đúng ngày sinh nhật`, `kinh nghiệm đặt quà sinh nhật sớm`, `theo dõi đơn hàng Kitten Charm`, `chính sách pre-order`
- **Chủ đề & Định hướng viết bài:** **Bài chuyển hóa rào cản chuyển đổi lớn nhất của website!** Thay vì né tránh dòng "Pre-order 10–15 ngày", giải thích minh bạch vì sao cần chuẩn bị đúng chữ cái A–Z & kiểm định kỹ lớp mạ + mặt xà cừ trước khi giao. Đính kèm bảng timeline "Ngày sinh nhật → Hạn chót đặt đơn" + link sang `/order-tracking.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Kinh Nghiệm Đặt Pre-Order Dây Chuyền Charm Chữ Cái Đúng Ngày Sinh Nhật (Không Lo Trễ!)
  - `H2`: Vì sao trang sức charm chữ cái A–Z thường mở đặt trước (Pre-order)?
    - `H3`: Đảm bảo đủ 26 chữ cái và 2 màu Gold/Silver không bị hết chữ đẹp
    - `H3`: Tuyển chọn thủ công mặt xà cừ tự nhiên & kiểm tra kỹ trước khi đóng hộp
  - `H2`: Bảng tính ngày đặt hàng an toàn theo ngày sinh nhật / lễ
    - `H3`: Khu vực TP.HCM (Quận 7 & nội thành): đặt trước tối thiểu 12–15 ngày
    - `H3`: Các tỉnh thành khác: đặt trước 15–18 ngày cho an toàn
  - `H2`: Quy trình đặt hàng và theo dõi vận đơn tại Kitten Charm
    - `H3`: 4 bước chọn mẫu, màu, chữ cái và ghi chú viết thiệp
    - `H3`: Cách tra cứu trạng thái đơn hàng bằng mã đơn trên website
- **Nguồn tham khảo phù hợp:** Chính sách Pre-order 10–15 ngày, vận chuyển và trang `order-tracking.html` của Kitten Charm (`data/content.json`).

#### Ngày 26 (Tuần 4 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Informational — Người mua quà đang tìm những câu chúc sinh nhật ngọt ngào để viết vào thiệp đi kèm món quà dây chuyền.
- **Từ khóa chính:** `lời chúc sinh nhật bạn gái kèm quà trang sức`
- **Từ khóa phụ:** `lời chúc sinh nhật ngọt ngào cho người yêu`, `viết thiệp tặng dây chuyền sinh nhật`, `status tặng quà bạn gái tiểu thư`, `lời chúc ngắn gọn`, `thiệp sinh nhật tiếng anh`
- **Chủ đề & Định hướng viết bài:** **Chiến thuật kéo traffic lớn học từ đối thủ Cara Luna (`101+ Lời chúc sinh nhật tặng người yêu`)!** Chia lời chúc ngắn gọn, dễ viết lên thiệp nhỏ (2–3 câu) kèm 1 mục gắn thẳng ý nghĩa sợi dây chuyền chữ cái/trái tim/xà cừ. CTA dẫn về chọn quà và mục "Ghi chú viết thiệp hộ" trong giỏ hàng.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 50+ Lời Chúc Sinh Nhật Bạn Gái Ngọt Ngào Khi Tặng Dây Chuyền & Trang Sức
  - `H2`: Lời chúc sinh nhật lãng mạn, ngắn gọn để ghi thiệp tay
    - `H3`: Lời chúc ngọt ngào chuẩn vibe "công chúa / nàng thơ"
    - `H3`: Lời chúc tinh tế cho bạn gái mới quen (không sến, dễ thương)
  - `H2`: Lời chúc gắn liền với từng món quà dây chuyền cụ thể
    - `H3`: Viết gì khi tặng dây chuyền chữ cái A–Z?
    - `H3`: Viết gì khi tặng dây chuyền trái tim pha lê hồng hoặc xà cừ ánh sao?
  - `H2`: 15 câu chúc sinh nhật tiếng Anh ngắn đẹp cho thiệp
    - `H3`: Phong cách tối giản, thanh lịch (ví dụ kiểu *"Happy Birthday, Princess!"*)
    - `H3`: Cách ghi chú để Kitten Charm viết thiệp và đóng hộp quà hộ bạn
- **Nguồn tham khảo phù hợp:** Tham chiếu cấu trúc bài lời chúc kéo traffic của Cara Luna (`caraluna.vn`); Bộ sưu tập 5 thiết kế & hộp quà Kitten Charm (`data/content.json`).

#### Ngày 27 (Tuần 4 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Informational — Tìm lời chúc sinh nhật bạn thân nữ (vừa hài hước vừa ấm áp) để ghi thiệp hoặc đăng story Instagram/Facebook.
- **Từ khóa chính:** `lời chúc sinh nhật bạn thân nữ hài hước và tình cảm`
- **Từ khóa phụ:** `lời chúc sinh nhật bestie ý nghĩa`, `ghi thiệp tặng bạn thân nữ`, `lời chúc sinh nhật ngắn hay`, `món quà tặng kèm thiệp sinh nhật`, `caption sinh nhật bạn thân`
- **Chủ đề & Định hướng viết bài:** Phối hợp chặt chẽ với bài Ngày 3 (`quà sinh nhật cho bạn thân nữ` đỉnh 49). Chia theo 3 tông giọng (lầy lội hài hước, chân thành sâu sắc, tiếng Anh ngắn gọn hợp caption) và gợi ý gắn kèm `Twin Charm Duo`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 45+ Lời Chúc Sinh Nhật Bạn Thân Nữ Vừa Lầy Lội Vừa Tình Cảm Ghi Thiệp Cực Xinh
  - `H2`: Lời chúc sinh nhật bạn thân nữ hài hước, đúng chất Gen Z
    - `H3`: Dành cho cô bạn thân "mỏ hỗn" nhưng luôn ở bên
    - `H3`: Lời chúc ngắn gọn làm caption story Instagram & TikTok
  - `H2`: Lời chúc sinh nhật sâu sắc cho người bạn đồng hành lâu năm
    - `H3`: Lời chúc dành cho tuổi 18–25 đầy ước mơ
    - `H3`: Lời chúc bình an, rực rỡ cho bạn thân tuổi 25–35
  - `H2`: Gợi ý kết hợp thiệp chúc và quà sinh nhật đôi siêu đáng yêu
    - `H3`: Chữ cái A–Z trên dây chuyền Twin Charm Duo thay lời gắn kết
    - `H3`: Cách chốt combo 2 sợi giảm 10% cực lợi cho hội bạn
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, từ khóa `quà sinh nhật bạn thân nữ`); Cara Luna Blog (`caraluna.vn`); Thông tin ưu đãi combo Kitten Charm (`data/content.json`).

#### Ngày 28 (Tuần 4 | Pillar 2 | Charm Chữ Cái A–Z)
- **Search Intent:** Informational / Commercial — Người yêu băn khoăn nên mua chữ cái đầu tên của *anh*, của *em*, hay của *cả hai* khi tặng dây chuyền.
- **Từ khóa chính:** `dây chuyền chữ cái cho người yêu`
- **Từ khóa phụ:** `tặng dây chuyền chữ cái đầu tên anh hay tên em`, `dây chuyền initial đôi tình nhân`, `ý nghĩa đeo chữ cái của người yêu`, `quà cặp đôi tinh tế`, `velvet heart letter`
- **Chủ đề & Định hướng viết bài:** Một câu hỏi cực kỳ thật và dễ viral trên mạng xã hội! Phân tích ưu/nhược điểm của từng lựa chọn (chữ cái tên nàng / chữ cái tên anh / mua cả đôi 2 chữ). Chèn callout ưu đãi mua 2 giảm 10% + internal link về `Velvet Heart Letter` & `Twin Charm Duo`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Tặng Dây Chuyền Chữ Cái Cho Người Yêu: Nên Chọn Chữ Tên Anh Hay Tên Em?
  - `H2`: 3 phương án chọn chữ cái trên dây chuyền khi tặng người yêu
    - `H3`: Chọn chữ cái tên nàng — Tôn vinh dấu ấn cá nhân của chính cô ấy
    - `H3`: Chọn chữ cái tên anh — Lãng mạn kiểu "đánh dấu chủ quyền" tinh tế
    - `H3`: Mua 2 sợi phối đôi (Twin Charm Duo) — Cân bằng và ngọt ngào nhất
  - `H2`: Gợi ý hỏi khéo bạn gái để chọn đúng phương án nàng thích
    - `H3`: Dành cho cô nàng hướng nội thích thanh lịch
    - `H3`: Dành cho cô nàng lãng mạn, thích thể hiện tình cảm
  - `H2`: Chọn mẫu charm & màu sắc phù hợp cho từng thông điệp tình yêu
    - `H3`: Velvet Heart Letter (trái tim hồng + chữ thư pháp)
    - `H3`: Nova Oval Initial (ánh xà cừ thanh lịch đeo đi làm hàng ngày)
- **Nguồn tham khảo phù hợp:** Vogue (`vogue.com`) — chuyên mục xu hướng *Initial Necklaces in Pop Culture*; ELLE Việt Nam (`elle.vn`); Bộ sưu tập Kitten Charm (`data/content.json`).

#### Ngày 29 (Tuần 5 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Người mua quà quan tâm ngoại hình hộp quà bên ngoài (unboxing experience) trước khi đặt hàng online.
- **Từ khóa chính:** `hộp quà tặng trang sức sinh nhật tiểu thư`
- **Từ khóa phụ:** `cách gói quà trang sức đẹp sang chảnh`, `hộp quà hồng ánh sao vàng`, `unboxing hộp quà Kitten Charm`, `túi chống oxy hóa trang sức`, `phụ kiện gói quà nữ`
- **Chủ đề & Định hướng viết bài:** Nhấn mạnh trải nghiệm **unboxing chuẩn công chúa**: hộp trang sức + hộp bảo vệ + túi chống oxy hóa tặng kèm sẵn trên **mọi đơn hàng**, không phát sinh phụ phí. Kèm hướng dẫn xin thêm hộp quà riêng khi mua 2+ sản phẩm làm quà cho nhiều người. Internal link về `Velvet Heart Letter` (có ảnh hộp quà sao vàng thật!) và `/products.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Hộp Quà Tặng Trang Sức Sinh Nhật Tiểu Thư: Bí Quyết Tạo Khoảnh Khắc "Wow" Khi Mở Hộp
  - `H2`: Vì sao trải nghiệm mở hộp quyết định 50% cảm xúc của món quà?
    - `H3`: Tâm lý ấn tượng thị giác đầu tiên của phái đẹp (16–35 tuổi)
    - `H3`: Khác biệt giữa túi zip sơ sài và hộp quà cứng lót mềm sang chảnh
  - `H2`: Trọn bộ đóng gói tiêu chuẩn miễn phí tại Kitten Charm gồm những gì?
    - `H3`: Hộp trang sức họa tiết sao vàng tiểu thư + hộp bảo vệ bên ngoài
    - `H3`: Túi chống oxy hóa giúp giữ dây chuyền sáng bóng sau khi nhận
  - `H2`: 3 mẹo nhỏ tự nâng cấp hộp quà tặng sinh nhật cực xinh
    - `H3`: Thêm ruy băng satin hồng, hoa khô baby hoặc xịt nhẹ nước hoa lên thiệp
    - `H3`: Lưu ý ghi chú xin thêm hộp quà riêng khi đặt từ 2 sản phẩm trở lên
- **Nguồn tham khảo phù hợp:** Tài liệu `packaging` chính thức của Kitten Charm (`data/content.json`); Ảnh sản phẩm thực tế `velvet-1.webp` tại Gallery website.

#### Ngày 30 (Tuần 5 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial — Độc giả đã đọc về quà tặng nhưng còn phân vân chưa biết chọn mẫu nào trong 5 thiết kế, cần một bài phân loại trực quan theo tính cách.
- **Từ khóa chính:** `cách chọn dây chuyền làm quà sinh nhật theo tính cách`
- **Từ khóa phụ:** `chọn trang sức theo phong cách bạn gái`, `nàng ngọt ngào hợp dây chuyền gì`, `nàng tối giản chọn charm nào`, `trắc nghiệm chọn quà sinh nhật`, `gợi ý mẫu Kitten Charm`
- **Chủ đề & Định hướng viết bài:** **Bài tổng kết & phân phối sức mạnh Internal Link cuối Tháng 1!** Chia thành 5 chân dung tính cách khớp đúng 1–1 với 5 SKU Kitten Charm, kèm bảng ma trận nhanh (Tính cách → Mẫu gợi ý → Màu → Giá). Link chéo về cả 5 `/san-pham/<slug>` và 4 bài Pillar Tháng 1.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Chọn Dây Chuyền Làm Quà Sinh Nhật Theo 5 Kiểu Tính Cách Phái Đẹp
  - `H2`: Bảng tra nhanh: Tính cách nàng ↔ Mẫu dây chuyền chữ cái chuẩn gu
    - `H3`: Nàng ngọt ngào, yêu nơ & pastel → Coquette Letter Edit (340K)
    - `H3`: Nàng thanh lịch, Old Money nhẹ nhàng → Nova Oval Initial (360K)
    - `H3`: Nàng mơ mộng, thích biển & ánh ngọc → Seashell Whisper (320K)
  - `H2`: Hai kiểu tính cách nổi bật khác dành cho tiệc tối và hội bạn
    - `H3`: Nàng sôi nổi, thân thiện thích đồ đôi → Twin Charm Duo (350K)
    - `H3`: Nàng kiêu kỳ, mê sự lấp lánh tâm điểm → Velvet Heart Letter (380K)
  - `H2`: 3 câu hỏi tự kiểm tra cuối cùng trước khi chốt đơn quà sinh nhật
    - `H3`: Đã kiểm tra chữ cái A–Z và màu Gold/Silver đúng chưa?
    - `H3`: Đã đặt trước ngày sinh nhật tối thiểu 12–15 ngày và áp mã KITTEN10 chưa?
- **Nguồn tham khảo phù hợp:** Toàn bộ dữ liệu 5 SKU, giá và đặc điểm thiết kế Kitten Charm (`data/content.json`); Tổng hợp phản hồi người dùng trên GA4 (`coquette-letter-edit` & `velvet-heart-letter`).

---

### THÁNG 2 (Ngày 31 – Ngày 60): Chiếm Lĩnh Ngách Coquette Tiểu Thư, Phối Đồ & Chuyên Gia Chất Liệu (E-E-A-T)

#### Ngày 31 (Tuần 5 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational — Tìm hiểu đầy đủ định nghĩa, nguồn gốc và đặc trưng nhận diện của phong cách Coquette / Coquette Core.
- **Từ khóa chính:** `phong cách coquette là gì`
- **Từ khóa phụ:** `coquette aesthetic là gì`, `nguồn gốc phong cách coquette`, `đặc trưng thời trang coquette core`, `phụ kiện không thể thiếu của coquette`, `coquette meaning`
- **Chủ đề & Định hướng viết bài:** **Bài Pillar lớn của Tháng 2**, đánh thẳng **`coquette`** (Google Trends TB 21.1, đỉnh 100 T2) và Rising **`coquette meaning` (+130%)**, **`coquette core` (+150%)**. Lọc khéo lượng tìm kiếm emoji/ký tự bằng 1 câu giới thiệu ngắn rồi dẫn sâu vào thời trang & phụ kiện để thu hút đúng tệp nữ 16–35. Internal link về `Coquette Letter Edit` và bài Ngày 32.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phong Cách Coquette Là Gì? Giải Mã Trào Lưu "Tiểu Thư Ngọt Ngào" Gây Bão Gen Z
  - `H2`: Nguồn gốc từ "Coquette" trong thời trang và văn hóa đại chúng
    - `H3`: Từ khái niệm tiếng Pháp thế kỷ 17 đến thẩm mỹ Rococo – Victorian
    - `H3`: Vì sao Coquette Core bùng nổ mạnh mẽ trên TikTok Việt Nam?
  - `H2`: 4 dấu hiệu nhận diện chuẩn một outfit phong cách Coquette
    - `H3`: Biểu tượng chiếc nơ (Bow) và ruy băng mềm mại
    - `H3`: Bảng màu pastel: hồng baby, trắng kem, đỏ cherry và xanh nhạt
    - `H3`: Chất liệu ren, voan, satin và phụ kiện ngọc trai/xà cừ
  - `H2`: Cách bắt đầu theo đuổi Coquette tinh tế từ món phụ kiện nhỏ
    - `H3`: Chọn 1 chiếc dây chuyền nơ chữ cái (Coquette Letter Edit) làm điểm nhấn
    - `H3`: Phân biệt Coquette thời trang với ký tự/icon coquette trên mạng xã hội
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) — chuyên mục giải mã *Phong cách Coquette*; Google Trends Việt Nam (`trends.google.com`, `coquette meaning +130%`, `coquette core +150%`); Wikipedia (`en.wikipedia.org`) — mục *Coquette / Rococo Fashion*.

#### Ngày 32 (Tuần 5 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Commercial / Transactional — Tìm danh sách các món phụ kiện chuẩn phong cách Coquette tiểu thư để phối cùng váy áo và mua sắm.
- **Từ khóa chính:** `phụ kiện phong cách coquette tiểu thư`
- **Từ khóa phụ:** `phụ kiện coquette gồm những gì`, `dây chuyền phong cách coquette`, `cách chọn trang sức coquette không bị sến`, `trend nơ và ngọc trai`, `local brand phụ kiện tiểu thư`
- **Chủ đề & Định hướng viết bài:** **Từ khóa giao điểm USP độc quyền mà cả 4 đối thủ (Cara Luna, Gix, Dot Dot Gem, Drama Queen) đều bỏ trống!** Checklist 6 món phụ kiện coquette thiết yếu (dây chuyền charm chữ cái, choker ngọc trai, kẹp nơ satin, khuyên tai ngọc trai, túi kẹp nách mini, vớ ren) và giải thích cách tránh "quá lố". Internal link về `/products.html` và 5 SKU.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 7 Phụ Kiện Phong Cách Coquette Tiểu Thư Nàng Nên Có Để Nâng Tầm Mọi Outfit
  - `H2`: Tại sao phụ kiện là "linh hồn" quyết định thần thái tiểu thư?
    - `H3`: Một chiếc váy trơn cơ bản đổi khác hoàn toàn nhờ dây chuyền charm
    - `H3`: Quy tắc "tối đa 3 món phụ kiện" để giữ vẻ thanh lịch sang chảnh
  - `H2`: Top 7 phụ kiện phong cách coquette đáng đầu tư nhất
    - `H3`: Dây chuyền charm nơ & chữ cái A–Z (Coquette Letter Edit, Twin Charm Duo)
    - `H3`: Dây chuyền xà cừ ánh ngọc & tim pha lê hồng (Nova, Seashell, Velvet Heart)
    - `H3`: Kẹp tóc nơ ruy băng, khuyên tai ngọc trai và túi mini satin
  - `H2`: Bí quyết chọn phụ kiện coquette không bị sến theo độ tuổi 16–35
    - `H3`: Tuổi 16–22: Ngọt ngào trẻ trung với nơ mảnh và đá hồng
    - `H3`: Tuổi 23–35: Tinh giản, ưu tiên xà cừ và kim loại mạ vàng 18K
- **Nguồn tham khảo phù hợp:** Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — xu hướng phụ kiện *Coquette*; Style-Republik (`stylerepublik.vn`); Bộ sưu tập Kitten Charm (`data/content.json`).

#### Ngày 33 (Tuần 5 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Tìm công thức phối đồ và trang sức tiểu thư sang chảnh khi đi tiệc tối, đám cưới, sinh nhật.
- **Từ khóa chính:** `cách phối đồ tiểu thư đi tiệc tối`
- **Từ khóa phụ:** `outfit tiểu thư sang chảnh đi tiệc`, `phối dây chuyền lấp lánh với váy dự tiệc`, `phụ kiện đi đám cưới cho nữ`, `váy trắng đeo dây chuyền gì`, `trang sức bắt sáng ban đêm`
- **Chủ đề & Định hướng viết bài:** Bám sóng **`phong cách tiểu thư`** vừa tăng vọt lên **52** điểm trên Google Trends T12/2026. Phân tích cách chọn mặt dây chuyền có độ bắt sáng tốt dưới ánh đèn vàng buổi tiệc (halo đá zircon / trái tim pha lê hồng). Internal link về `Velvet Heart Letter` và `Nova Oval Initial`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Phối Đồ Tiểu Thư Đi Tiệc Tối Sang Chảnh & Bắt Sáng Chuẩn Nàng Thơ
  - `H2`: Công thức chọn váy và bảng màu tiểu thư nổi bật dưới đèn tiệc
    - `H3`: Váy trắng kem satin, đầm đen cổ vuông và đầm hồng phấn
    - `H3`: Chất liệu vải tạo hiệu ứng sang trọng dù ngân sách vừa phải
  - `H2`: Gợi ý chọn dây chuyền lấp lánh đi tiệc theo từng kiểu váy
    - `H3`: Đầm cúp ngực / trễ vai: Tỏa sáng với Velvet Heart Letter (mặt 23mm)
    - `H3`: Đầm tay bồng cổ vuông: Dịu dàng với Coquette Letter Edit
    - `H3`: Đầm lụa tối giản đi đám cưới: Sang nhẹ cùng Nova Oval Initial
  - `H2`: 3 lỗi phối phụ kiện đi tiệc cần tránh để không bị dìm dáng
    - `H3`: Đeo dây quá dài lẫn vào họa tiết váy
    - `H3`: Kết hợp quá nhiều kim loại và đá lớn cùng lúc
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, `phong cách tiểu thư` đỉnh 52 T12); ELLE Việt Nam (`elle.vn`) — chuyên mục thời trang dự tiệc; Thông số sản phẩm Kitten Charm (`data/content.json`).

#### Ngày 34 (Tuần 5 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational — Tìm cảm hứng phối váy hoa nhí, cardigan và dây chuyền charm cho buổi đi cafe trà chiều, dã ngoại hoặc chụp ảnh.
- **Từ khóa chính:** `phối đồ coquette đi trà chiều và chụp ảnh`
- **Từ khóa phụ:** `outfit cafe trà chiều kiểu Pháp`, `phối váy hoa nhí với dây chuyền charm`, `phụ kiện chụp ảnh sống ảo đẹp`, `style nàng thơ nhẹ nhàng`, `afternoon tea outfit`
- **Chủ đề & Định hướng viết bài:** Chạm đúng lối sống của tệp nữ 18–28 tại TP.HCM & Hà Nội (đi quán cafe concept cổ điển/Pháp ở Q1, Q7, Thảo Điền). Gợi ý tận dụng nắng chiều tự nhiên để xà cừ `Seashell Whisper` và pha lê hồng bắt sáng lung linh trên ảnh. Internal link về `Coquette Letter Edit` và `Seashell Whisper`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Gợi Ý 6 Outfit Coquette Đi Trà Chiều & Chụp Ảnh Cực Nàng Thơ Cho Cuối Tuần
  - `H2`: Vẻ đẹp nhẹ nhàng của phong cách trà chiều kiểu Pháp (French Tea Time)
    - `H3`: Bảng màu kem bơ, trắng ngà, hồng đào và xanh baby
    - `H3`: Vai trò của phụ kiện kim loại ánh vàng dưới nắng chiều tự nhiên
  - `H2`: 6 bản phối váy áo kèm dây chuyền charm chụp ảnh cực ăn hình
    - `H3`: Váy hoa nhí cổ tim + Coquette Letter Edit
    - `H3`: Áo cardigan mỏng + váy lụa + Seashell Whisper ánh ngũ sắc
    - `H3`: Đầm babydoll trắng + layering choker ngọc trai và dây chữ cái
  - `H2`: Mẹo nhỏ tạo dáng tay & cổ để khoe khéo mặt charm trên ảnh
    - `H3`: Góc nghiêng 3/4 bắt nắng vào xương quai xanh
    - `H3`: Chọn tone makeup má hồng baby và môi bóng đồng điệu
- **Nguồn tham khảo phù hợp:** Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — phong cách *French Girl & Coquette*; Gallery ảnh lookbook thật của Kitten Charm (`/blog.html` & `data/content.json`).

#### Ngày 35 (Tuần 5 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational — Độc giả tò mò về sự khác nhau giữa 3 xu hướng đang hot (*Coquette*, *Balletcore*, *Old Money*) để tìm ra đúng phong cách của mình.
- **Từ khóa chính:** `phân biệt coquette, balletcore và old money tiểu thư`
- **Từ khóa phụ:** `so sánh phong cách coquette và balletcore`, `old money chic kết hợp coquette`, `chọn trang sức theo aesthetic`, `xu hướng thời trang nữ tính`, `coquette core`
- **Chủ đề & Định hướng viết bài:** Khai thác trực tiếp Rising keyword **`coquette core` (+150%)** và nâng tầm kiến thức thời trang cho blog (chuẩn editorial như Dot Dot Gem). Có bảng so sánh trực quan 3 cột + ánh xạ thẳng từng phong cách sang 1 mẫu Kitten Charm. Internal link về `Coquette Letter Edit`, `Nova Oval Initial` và `Velvet Heart Letter`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phân Biệt Coquette, Balletcore & Old Money Tiểu Thư: Bạn Hợp Phong Cách Nào?
  - `H2`: Bảng so sánh nhanh 3 thẩm mỹ nữ tính đình đám nhất 2026–2027
    - `H3`: Bảng màu, chất liệu vải và cảm hứng văn hóa đặc trưng
    - `H3`: Kiểu trang sức và phụ kiện đại diện cho từng aesthetic
  - `H2`: Đi sâu vào từng phong cách & chọn mẫu Kitten Charm tương ứng
    - `H3`: Coquette ngọt ngào kiêu kỳ → Coquette Letter Edit (nơ vàng + đá hồng)
    - `H3`: Balletcore trong trẻo mềm mại → Twin Charm Duo / Velvet Heart Letter
    - `H3`: Old Money tiểu thư sang trầm → Nova Oval Initial (xà cừ khắc tia sao)
  - `H2`: Có thể mix lai giữa Coquette và Old Money không?
    - `H3`: Công thức "Quiet Luxury Coquette" cực hợp nữ 23–35 tuổi
    - `H3`: Cách phối màu vàng 18K giữ sự sang trọng tuyệt đối
- **Nguồn tham khảo phù hợp:** L'Officiel Vietnam (`lofficielvietnam.com`) & ELLE Việt Nam (`elle.vn`) — các bài về *Balletcore, Coquette & Old Money*; Google Trends Việt Nam (`coquette core +150%`).

#### Ngày 36 (Tuần 6 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Tìm phụ kiện, dây chuyền hợp mặc cùng áo dài cách tân hoặc đầm du xuân phong cách tiểu thư dịp Tết.
- **Từ khóa chính:** `phối đồ phong cách tiểu thư diện Tết`
- **Từ khóa phụ:** `phụ kiện mặc áo dài cách tân đẹp`, `đeo dây chuyền gì với áo dài Tết`, `trang sức màu vàng hợp đồ Tết`, `outfit du xuân tiểu thư`, `phụ kiện chụp ảnh tết`
- **Chủ đề & Định hướng viết bài:** **Bài mùa vụ kịp Tết Âm Lịch 2027!** Bắt trúng đỉnh **`phong cách tiểu thư` (52 điểm cuối T12, HN 100, HCM 71)**. Hướng dẫn phối dây chuyền theo từng kiểu cổ áo dài (cổ tròn, cổ thuyền, cổ yếm cách tân) và nhấn mạnh màu **Gold 18K** mang ý nghĩa may mắn đầu năm. Internal link về `Nova Oval Initial`, `Seashell Whisper`, `Velvet Heart Letter`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phối Đồ Phong Cách Tiểu Thư Diện Tết 2027: Chọn Dây Chuyền Hợp Áo Dài Cách Tân
  - `H2`: Xu hướng diện Tết 2027: Ngọt ngào, thanh lịch và sáng bừng ánh vàng
    - `H3`: Màu áo dài hồng phấn, trắng kem, đỏ đô nên đi cùng phụ kiện màu nào?
    - `H3`: Vì sao trang sức ánh vàng 18K & xà cừ cực hợp không khí du xuân?
  - `H2`: Cách chọn dây chuyền chữ cái theo kiểu cổ áo dài & đầm Tết
    - `H3`: Áo dài cổ tròn/cổ yếm khoét nhẹ → Đeo Seashell Whisper hoặc Nova Oval Initial
    - `H3`: Áo dài cổ trụ kín → Kết hợp khoe ngoài nền vải lụa trơn
    - `H3`: Váy tweed / đầm nhung du xuân → Tỏa sáng cùng Velvet Heart Letter
  - `H2`: Mẹo đặt phụ kiện Tết & bảo quản khi đi chúc Tết cả ngày
    - `H3`: Lưu ý đặt sớm để kịp diện mùng 1
    - `H3`: Cách lau mồ hôi nhẹ và cất túi chống oxy hóa sau mỗi buổi du xuân
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, `phong cách tiểu thư` đỉnh 52 cuối T12); Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — xu hướng phối phụ kiện áo dài Tết; Thông số Kitten Charm (`data/content.json`).

#### Ngày 37 (Tuần 6 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational — Người trẻ tìm hiểu nhánh mới *Dark Coquette* (đã lọt Top 10 Related Queries của `coquette` trên Google Trends VN!).
- **Từ khóa chính:** `dark coquette và soft coquette khác nhau thế nào`
- **Từ khóa phụ:** `phong cách dark coquette là gì`, `phối đồ soft coquette màu hồng phấn`, `chọn dây chuyền bạc hay vàng cho dark coquette`, `thẩm mỹ coquette`, `coquette outfit`
- **Chủ đề & Định hướng viết bài:** Nhắm thẳng từ khóa **`dark coquette` (Top 10 Google Trends)**. Rất ít blog tiếng Việt viết bài sâu phân biệt *Dark* vs *Soft* Coquette. Khéo léo quảng bá tùy chọn màu **Silver** (hợp Dark Coquette) và **Gold** (hợp Soft Coquette) trên toàn bộ 5 SKU Kitten Charm!
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dark Coquette & Soft Coquette Khác Nhau Thế Nào? Cách Phối Phụ Kiện Chuẩn Gu
  - `H2`: Giải mã 2 thái cực hấp dẫn nhất của trào lưu Coquette
    - `H3`: Soft Coquette — Hồng phấn, kem bơ, ngây thơ và trong trẻo
    - `H3`: Dark Coquette — Đen ren, đỏ rượu, kiêu kỳ và bí ẩn hơn
  - `H2`: Chọn màu dây chuyền Gold hay Silver cho từng phiên bản Coquette?
    - `H3`: Biến thể Silver của Kitten Charm tôn trọn vẻ lạnh sang Dark Coquette
    - `H3`: Biến thể Gold tôn trọn sự ngọt ngào ấm áp Soft Coquette
  - `H2`: 4 bản phối ứng dụng thực tế không bị quá kịch tính khi đi chơi
    - `H3`: Áo ren đen + váy xếp ly + Coquette Letter Edit bản Silver
    - `H3`: Váy trắng kem + cardigan hồng + Velvet Heart Letter bản Gold
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, Top query `dark coquette`); ELLE Việt Nam (`elle.vn`) — xu hướng *Dark Feminine & Coquette*; Biến thể Gold/Silver Kitten Charm (`data/content.json`).

#### Ngày 38 (Tuần 6 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Độc giả gặp khó khăn khi không biết cổ vuông, trễ vai, cổ chữ V hay cổ lọ nên đeo dây chuyền dáng nào cho đẹp.
- **Từ khóa chính:** `phối dây chuyền theo từng kiểu cổ áo`
- **Từ khóa phụ:** `váy cổ vuông đeo dây chuyền gì`, `áo trễ vai hợp vòng cổ nào`, `cổ chữ V đeo mặt dây chuyền gì`, `áo cổ tim phối dây chuyền charm`, `mẹo phối phụ kiện`
- **Chủ đề & Định hướng viết bài:** Dạng bài evergreen siêu hữu ích, lưu giữ người đọc lâu (tăng Engagement Time trên GA4). Đưa bảng sơ đồ **"Kiểu cổ áo → Độ dài dây (40–45cm) → Dáng mặt charm Kitten Charm phù hợp nhất"**. Internal link về cả 5 SKU.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Bí Quyết Phối Dây Chuyền Theo Từng Kiểu Cổ Áo: Tôn Xương Quai Xanh Đỉnh Cao
  - `H2`: Nguyên tắc cốt lõi: Đường nét mặt dây chuyền đồng điệu với đường cổ áo
    - `H3`: Vì sao dây 40+5cm là độ dài "quốc dân" cân được hầu hết cổ áo?
    - `H3`: Tránh để mặt charm chạm đúng viền cổ áo gây rối mắt
  - `H2`: Hướng dẫn chọn dây chuyền cho 6 kiểu cổ áo phổ biến nhất
    - `H3`: Cổ vuông & trễ vai — Nổi bật với Coquette Letter Edit & Velvet Heart Letter
    - `H3`: Cổ chữ V & cổ tim — Chấm phá tinh tế cùng Twin Charm Duo
    - `H3`: Cổ tròn, sơ mi & cổ lọ — Thanh lịch với Nova Oval Initial & Seashell Whisper
  - `H2`: Mẹo điều chỉnh nấc tăng đơ để phối nhanh mỗi sáng
    - `H3`: Nới lỏng 43–45cm cho áo cổ tròn/len mỏng
    - `H3`: Thu ngắn 40cm cho váy cổ vuông và đầm hai dây
- **Nguồn tham khảo phù hợp:** Who What Wear (`whowhatwear.com`) — *How to Match Necklaces to Necklines*; Canifa Style Blog (`canifa.com`) / ELLE Việt Nam (`elle.vn`); Thông số dây `40+5cm` Kitten Charm (`data/content.json`).

#### Ngày 39 (Tuần 6 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Khách hàng thích màu hồng nhưng sợ đeo trang sức đá hồng bị sến hoặc trẻ con, cần bí quyết phối cho sang.
- **Từ khóa chính:** `phối phụ kiện màu hồng pastel không bị sến`
- **Từ khóa phụ:** `cách phối trang sức đá hồng tinh tế`, `màu hồng phấn kết hợp vàng 18k`, `phối đồ hồng trắng kiểu tiểu thư`, `mẹo mặc đồ pink glam`, `đá pha lê hồng`
- **Chủ đề & Định hướng viết bài:** Định vị đúng DNA **Pink Glam** của Kitten Charm! Chia sẻ quy tắc phối màu thời trang **60–30–10** (60% trung tính trắng/be/đen + 30% màu phụ + 10% điểm nhấn hồng lấp lánh trên mặt dây chuyền). Internal link về `Velvet Heart Letter`, `Coquette Letter Edit`, `Twin Charm Duo`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Phối Phụ Kiện Màu Hồng Pastel Chuẩn "Pink Glam" Sang Chảnh, Không Bị Sến
  - `H2`: Vì sao hồng pastel khi kết hợp ánh vàng 18K lại trông rất "đắt tiền"?
    - `H3`: Quy tắc phối màu 60–30–10 giúp tổng thể thanh thoát
    - `H3`: Tránh diện nguyên cây hồng đậm từ đầu tới chân nếu muốn nét tiểu thư
  - `H2`: 3 bản phối màu trang phục nâng tầm trang sức đá hồng
    - `H3`: Trắng kem + be sữa + đá hồng (ngọt ngào đi cafe)
    - `H3`: Đen tuyền / xám lông chuột + đá hồng (quyến rũ đi tiệc tối)
    - `H3`: Denim xanh nhạt + sơ mi trắng + charm nơ hồng (năng động dạo phố)
  - `H2`: Gợi ý 3 mẫu dây chuyền điểm xuyết pha lê hồng tinh tế nhất
    - `H3`: Velvet Heart Letter, Coquette Letter Edit & Twin Charm Duo
    - `H3`: Lưu ý giữ lớp đá pha lê hồng luôn trong suốt, không bám bụi kem nền
- **Nguồn tham khảo phù hợp:** Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — chuyên mục *Pink Glam & Pastel Styling*; Dữ liệu sản phẩm Kitten Charm (`data/content.json`).

#### Ngày 40 (Tuần 6 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Nữ văn phòng 24–35 tuổi tìm trang sức mảnh, thanh lịch để đeo đi làm mà vẫn giữ nét nữ tính tiểu thư.
- **Từ khóa chính:** `phối đồ công sở nữ tính cùng dây chuyền charm mảnh`
- **Từ khóa phụ:** `trang sức đi làm nhẹ nhàng tinh tế`, `dây chuyền công sở dưới 400k`, `phối áo sơ mi với vòng cổ chữ cái`, `style tiểu thư văn phòng`, `nova oval initial`
- **Chủ đề & Định hướng viết bài:** Mở rộng tệp mua sắm sang **nữ 24–35 tuổi có thu nhập ổn định** (phần lớn khách tìm *coquette* chỉ nghĩ tới 16–22, nhưng Kitten Charm phục vụ tới 35 tuổi!). Chọn `Nova Oval Initial` (360k) và `Seashell Whisper` (320k) làm nhân vật chính.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phối Đồ Công Sở Nữ Tính Với Dây Chuyền Charm Mảnh: Thanh Lịch Suốt 8 Tiếng
  - `H2`: 3 nguyên tắc chọn trang sức đi làm vừa đẹp vừa chuyên nghiệp
    - `H3`: Kích thước mặt nhỏ gọn (dưới 20mm), không phát tiếng ồn lách cách
    - `H3`: Độ dài chuẩn 40–45cm nằm gọn trong khe cổ áo sơ mi mở 1–2 nút
  - `H2`: Gợi ý công thức mix trang phục văn phòng cùng dây chuyền xà cừ chữ cái
    - `H3`: Sơ mi lụa trắng + quần âu kem + Nova Oval Initial
    - `H3`: Áo blazer beige + đầm midi trơn + Seashell Whisper
    - `H3`: Áo len dệt kim cổ tròn + dây tăng đơ dài 45cm
  - `H2`: Chuyển đổi outfit từ văn phòng sang buổi hẹn tối chỉ trong 30 giây
    - `H3`: Phối thêm 1 tầng dây mảnh hoặc thay bằng Velvet Heart Letter khi đi tiệc
    - `H3`: Mẹo cất sẵn túi chống oxy hóa nhỏ trong túi xách đi làm
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) — chuyên mục *Officewear Styling*; Thông số kích thước mặt 18mm `Nova Oval Initial` & `Seashell Whisper` (`data/content.json`).

#### Ngày 41 (Tuần 6 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Tìm phụ kiện đi biển, resort hoặc chụp ảnh du lịch mùa hè mang cảm giác nàng tiên cá (Mermaidcore).
- **Từ khóa chính:** `phối dây chuyền vỏ sò xà cừ đi biển mùa hè`
- **Từ khóa phụ:** `phụ kiện đi biển phong cách nàng tiên cá`, `mermaidcore jewelry là gì`, `phối váy maxi với dây chuyền xà cừ`, `trang sức chụp ảnh biển`, `seashell whisper`
- **Chủ đề & Định hướng viết bài:** Đón **đỉnh phụ mùa hè của `coquette` (33 điểm vào tháng 7/2026)** và đẩy mạnh SKU **`Seashell Whisper` (320k, badge Mermaid Glow)**. Phải lồng ghép cảnh báo quan trọng: **chụp ảnh trên bờ cực đẹp nhưng tháo ra trước khi xuống tắm biển** để bảo vệ lớp mạ vàng 18K khỏi nước muối!
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phối Dây Chuyền Vỏ Sò Xà Cừ Đi Biển: Đẹp Chuẩn Mermaid Glow & Không Lo Hỏng Mạ
  - `H2`: Vì sao trang sức vỏ sò xà cừ là biểu tượng không thể thiếu của mùa hè?
    - `H3`: Xu hướng Mermaidcore kết hợp Coquette nữ tính
    - `H3`: Hiệu ứng ánh ngũ sắc của vỏ trai bướm trắng dưới nắng biển
  - `H2`: 4 bản phối đi biển & resort cùng Seashell Whisper (320.000đ)
    - `H3`: Váy maxi trắng hở lưng + tóc uốn sóng nhẹ
    - `H3`: Áo croptop linen + chân váy midi màu kem hoặc xanh biển nhạt
  - `H2`: Lưu ý sống còn khi mang dây chuyền mạ vàng đi du lịch biển
    - `H3`: Tháo trang sức trước khi bơi nước biển hoặc hồ bơi chứa clo
    - `H3`: Lau sạch mồ hôi, cất kín trong hộp bảo vệ khi đi chuyển vali
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, đỉnh phụ `coquette` tháng 7); Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — xu hướng *Mermaidcore*; Hướng dẫn bảo quản & thông số `Seashell Whisper` (`data/content.json`).

#### Ngày 42 (Tuần 6 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Nữ 18–30 muốn chuẩn bị trang phục và phụ kiện tinh tế, thu hút cho buổi hẹn hò buổi tối.
- **Từ khóa chính:** `phối trang sức đi hẹn hò buổi tối lãng mạn`
- **Từ khóa phụ:** `đeo dây chuyền gì đi date đầu`, `outfit đi hẹn hò sang nhẹ nhàng`, `điểm nhấn xương quai xanh thu hút`, `phụ kiện tôn da buổi tối`, `trang sức tạo điểm nhấn`
- **Chủ đề & Định hướng viết bài:** Dây chuyền chữ cái tạo **một điểm khơi gợi trò chuyện tự nhiên** ngay buổi hẹn đầu (người kia sẽ chú ý và hỏi ý nghĩa chữ cái!). Phân chia 3 phong cách hẹn hò: cafe tối, ăn tối sang trọng, dạo phố. Internal link về `Coquette Letter Edit` và `Velvet Heart Letter`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Đeo Dây Chuyền Gì Đi Hẹn Hò Buổi Tối? 5 Cách Tạo Điểm Nhấn Tinh Tế Khiến Đối Phương Nhớ Mãi
  - `H2`: Tại sao một sợi dây chuyền mảnh ở xương quai xanh lại tạo sức hút lớn?
    - `H3`: Điểm bắt sáng ngay vùng giao tiếp bằng ánh mắt
    - `H3`: Chiếc charm chữ cái A–Z — Gợi mở câu chuyện thú vị trong buổi date đầu
  - `H2`: Chọn dây chuyền phù hợp cho từng bối cảnh hẹn hò
    - `H3`: Hẹn cafe / xem phim nhẹ nhàng → Coquette Letter Edit hoặc Twin Charm Duo
    - `H3`: Ăn tối nhà hàng / rooftop → Velvet Heart Letter (đá hồng halo nổi bật)
    - `H3`: Dạo phố gió mát buổi tối → Layering Nova Oval Initial + dây mảnh
  - `H2`: Checklist nhỏ trước khi ra khỏi nhà đi hẹn hò
    - `H3`: Xịt nước hoa trước khi đeo dây chuyền 5 phút
    - `H3`: Kiểm tra độ thẳng của mặt charm trước gương dưới đèn vàng
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) — chuyên mục *Date Night Styling*; Tài liệu sản phẩm & quy tắc sử dụng Kitten Charm (`data/content.json`).

#### Ngày 43 (Tuần 7 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Nữ sinh, sinh viên 16–24 tuổi tìm phụ kiện nhẹ nhàng, bắt hình để chụp ảnh kỷ yếu hoặc sinh nhật concept công chúa/tiểu thư.
- **Từ khóa chính:** `phụ kiện chụp ảnh kỷ yếu và sinh nhật concept tiểu thư`
- **Từ khóa phụ:** `trang sức chụp ảnh sinh nhật đẹp`, `phụ kiện chụp kỷ yếu nhẹ nhàng`, `cách phối vòng cổ khi chụp studio`, `outfit sinh nhật công chúa`, `chụp ảnh coquette`
- **Chủ đề & Định hướng viết bài:** Khai thác mạnh **tệp 16–24 tuổi** (mùa chụp kỷ yếu học sinh/sinh viên & tiệc sinh nhật studio rất rộ). Hướng dẫn chọn phụ kiện không bị lóa flash studio và gợi ý tự tặng mình 1 chiếc charm chữ cái đánh dấu tuổi 18/20/22. Internal link về `Coquette Letter Edit` và `Velvet Heart Letter`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phụ Kiện Chụp Ảnh Kỷ Yếu & Sinh Nhật Concept Tiểu Thư: Đẹp Xuất Sắc Dưới Mọi Ống Kính
  - `H2`: 3 nguyên tắc chọn trang sức khi chụp ảnh có đèn flash studio
    - `H3`: Ưu tiên kích thước vừa vặn (18–23mm) để không bị chìm trên ảnh bán thân
    - `H3`: Kết hợp màu Gold/Silver hài hòa với tone màu váy và backdrop
  - `H2`: Gợi ý phụ kiện cho 3 concept chụp ảnh hot nhất của nữ 16–24
    - `H3`: Concept sinh nhật công chúa (bóng bay hồng, bánh kem nơ) → Coquette Letter Edit
    - `H3`: Concept studio tối giản váy trắng/đen → Velvet Heart Letter
    - `H3`: Concept kỷ yếu áo dài trắng / đồng phục thanh lịch → Nova Oval Initial
  - `H2`: Lưu ý đặt phụ kiện kịp lịch book studio và chụp ngoại cảnh
    - `H3`: Chụp ảnh kỷ yếu theo nhóm bạn thân: tận dụng combo 2+ giảm 10%
    - `H3`: Mẹo giữ sáng charm trong suốt buổi chụp ngoài trời
- **Nguồn tham khảo phù hợp:** Bộ sưu tập & hình ảnh lookbook Kitten Charm (`data/content.json`); Xu hướng chụp ảnh *Coquette Birthday* trên Instagram/TikTok Việt Nam (tham khảo Style-Republik `stylerepublik.vn`).

#### Ngày 44 (Tuần 7 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Giải đáp thắc mắc thường gặp: mặc váy trắng hay váy đen thì nên phối dây chuyền vàng (Gold) hay bạc (Silver).
- **Từ khóa chính:** `phối dây chuyền vàng với váy trắng và váy đen`
- **Từ khóa phụ:** `váy trắng đeo dây chuyền vàng hay bạc`, `đầm đen phối phụ kiện gì nổi bật`, `quy tắc tương phản trang sức`, `trang sức tone vàng ấm`, `phối phụ kiện cơ bản`
- **Chủ đề & Định hướng viết bài:** Dạng bài cực thiết thực cho mọi tủ đồ nữ giới. Liên kết chéo tự nhiên với bài Ngày 10 (`chọn màu gold hay silver theo tone da`). Có bảng so sánh hiệu ứng thị giác (Váy trắng + Gold / Váy trắng + Silver / Váy đen + Gold / Váy đen + Silver). Internal link về 5 SKU.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Váy Trắng & Váy Đen Nên Đeo Dây Chuyền Vàng Hay Bạc? Quy Tắc Phối Chuẩn Sang Chảnh
  - `H2`: Váy trắng nên phối dây chuyền Gold hay Silver?
    - `H3`: Váy trắng + màu Gold — Vẻ đẹp ấm áp, cổ điển kiểu Old Money
    - `H3`: Váy trắng + màu Silver — Trong trẻo, tinh khôi và hiện đại
  - `H2`: Váy đen nên phối dây chuyền Gold hay Silver?
    - `H3`: Váy đen + màu Gold — Tương phản sang trọng, quyền lực đi tiệc
    - `H3`: Váy đen + màu Silver — Sắc sảo đúng chất Dark Coquette
  - `H2`: Gợi ý nhanh chọn mẫu Kitten Charm cho 2 chiếc váy "quốc dân"
    - `H3`: Váy trắng đi chơi/đi học → Coquette Letter Edit hoặc Seashell Whisper
    - `H3`: Váy đen đi tiệc tối → Velvet Heart Letter hoặc Nova Oval Initial
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) — chuyên mục quy tắc phối trang sức cơ bản; Dữ liệu 2 màu Gold/Silver của 5 SKU Kitten Charm (`data/content.json`).

#### Ngày 45 (Tuần 7 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational — Người dùng trẻ tìm ý tưởng trang trí bàn trang điểm và góc trưng bày trang sức theo phong cách Coquette Aesthetic.
- **Từ khóa chính:** `tạo không gian trưng bày trang sức coquette decor`
- **Từ khóa phụ:** `coquette decor bàn trang điểm`, `cách sắp xếp hộp trang sức đẹp`, `ý tưởng góc chụp ảnh phụ kiện tiểu thư`, `bảo quản dây chuyền trên khay`, `khay đựng trang sức`
- **Chủ đề & Định hướng viết bài:** **Đánh trúng Rising keyword tăng mạnh nhất trên Google Trends VN của toàn bộ khảo sát: `coquette decor` (+250%)!!** Hướng dẫn cách bày biện bàn trang điểm vừa đẹp sống ảo vừa **chống oxy hóa đúng cách** (phơi ở khay dễ xỉn hơn cất kín trong hộp/túi zip!). Internal link về bài bảo quản Ngày 5 và hộp quà sao vàng Kitten Charm.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 7 Ý Tưởng Coquette Decor Bàn Trang Điểm & Góc Trưng Bày Trang Sức Siêu Xinh
  - `H2`: Bảng màu và món đồ decor đặc trưng tạo chất Coquette ngay tức thì
    - `H3`: Gương viền ren, nến thơm pastel, lọ hoa hồng nhạt và khay sứ hình nơ
    - `H3`: Tận dụng hộp quà sao vàng Kitten Charm như một món decor nhỏ
  - `H2`: Cách trưng bày dây chuyền vừa đẹp mắt vừa hạn chế xỉn màu
    - `H3`: Chỉ treo ngoài khay các món đeo thường xuyên trong tuần
    - `H3`: Cất trang sức ít đeo vào túi chống oxy hóa trong ngăn hộp có nắp
  - `H2`: Mẹo setup góc chụp ảnh flatlay trang sức tại nhà bằng điện thoại
    - `H3`: Dùng nền vải satin/ren trắng cạnh cửa sổ ánh sáng tự nhiên
    - `H3`: Cách đặt dây chuyền chữ cái không bị xoắn mặt charm
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, Rising **`coquette decor +250%`**); Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — xu hướng decor phòng phong cách *Coquette*; Hướng dẫn bảo quản Kitten Charm (`data/content.json`).

#### Ngày 46 (Tuần 7 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational — Độc giả quan tâm thẩm mỹ châu Á và châu Âu muốn biết sự khác biệt giữa phong cách tiểu thư Hàn Quốc và Pháp (Parisian Chic).
- **Từ khóa chính:** `phong cách tiểu thư Hàn Quốc vs Pháp khác gì`
- **Từ khóa phụ:** `trang sức kiểu Hàn nhẹ nhàng`, `vòng cổ Parisian chic tối giản`, `phối nơ kiểu Pháp và Hàn`, `xu hướng phụ kiện nữ châu Á 2026–2027`, `gu tiểu thư sang trọng`
- **Chủ đề & Định hướng viết bài:** Mở rộng độ phủ Topical Authority cho cụm *tiểu thư*. So sánh cách chọn dây chuyền, kích thước charm và màu kim loại giữa K-style (hơi hướng ngọt ngào, đá nhỏ lấp lánh) và Parisian Chic (vàng ấm, mặt oval, xà cừ tự nhiên). Gắn đúng SKU Kitten Charm cho từng gu.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phong Cách Tiểu Thư Hàn Quốc vs Pháp: Khác Biệt Ở Đâu & Nên Chọn Trang Sức Gì?
  - `H2`: So sánh tinh thần thời trang tiểu thư Hàn Quốc và Parisian Chic
    - `H3`: Tiểu thư Hàn Quốc: Ngọt ngào, mềm mại, màu pastel trong trẻo
    - `H3`: Tiểu thư Pháp: Phóng khoáng, cổ điển, sắc vàng ấm và nét thanh lịch tự nhiên
  - `H2`: Chọn dây chuyền Kitten Charm theo từng trường phái thẩm mỹ
    - `H3`: Fan tiểu thư Hàn → Coquette Letter Edit & Twin Charm Duo
    - `H3`: Fan tiểu thư Pháp → Nova Oval Initial & Seashell Whisper
  - `H2`: Cách dung hòa cả 2 phong cách trong tủ đồ hàng ngày
    - `H3`: Quy tắc "váy tối giản kiểu Pháp + 1 charm lấp lánh kiểu Hàn"
    - `H3`: Gợi ý màu Gold/Silver tôn lên từng vibe
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) & L'Officiel Vietnam (`lofficielvietnam.com`) — chuyên mục *K-Fashion vs Parisian Chic*; Bộ sưu tập Kitten Charm (`data/content.json`).

#### Ngày 47 (Tuần 7 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational / Commercial — Nữ sinh, sinh viên 16–22 tuổi tìm phụ kiện nhẹ nhàng, lịch sự, không vi phạm nội quy mà vẫn xinh khi đi học.
- **Từ khóa chính:** `phối đồ tựu trường và đi học thanh lịch cho nữ sinh`
- **Từ khóa phụ:** `phụ kiện đi học không lố cho sinh viên`, `dây chuyền mảnh hợp áo polo sơ mi`, `trang sức 16–22 tuổi giá mềm`, `quà tựu trường nữ`, `dây chuyền dưới 350k`
- **Chủ đề & Định hướng viết bài:** Phủ trực tiếp phân khúc **16–22 tuổi** (đầu dải khách hàng mục tiêu). Tập trung vào sự tinh tế, nhỏ nhẹ, không gây khó chịu khi học cả ngày và mức giá mềm 320k–350k (`Seashell Whisper`, `Coquette Letter Edit`).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Phối Phụ Kiện & Dây Chuyền Đi Học Thanh Lịch Cho Nữ Sinh, Sinh Viên (16–22 Tuổi)
  - `H2`: 3 tiêu chí chọn phụ kiện đi học vừa xinh vừa gọn gàng
    - `H3`: Dây mảnh nhẹ nhàng, dễ ẩn hoặc khoe nhẹ trong cổ áo sơ mi/polo
    - `H3`: Bền màu, an toàn với mồ hôi và hoạt động cả ngày dài
  - `H2`: Gợi ý phối đồ đi học đại học & cafe nhóm sau giờ học
    - `H3`: Sơ mi/polo trắng + Seashell Whisper (320K) nhẹ tựa sương mai
    - `H3`: Cardigan pastel + chân váy xếp ly + Coquette Letter Edit (340K)
  - `H2`: Mẹo tiết kiệm cho sinh viên khi sắm trang sức cùng bạn cùng lớp
    - `H3`: Tận dụng ưu đãi mua 2 giảm 10% món thấp nhất + mã KITTEN10
    - `H3`: Quy tắc tháo dây khi học thể dục để giữ lớp mạ luôn mới
- **Nguồn tham khảo phù hợp:** Bảng giá, chính sách ưu đãi & bảo quản Kitten Charm (`data/content.json`); Tham khảo xu hướng thời trang sinh viên trên Style-Republik (`stylerepublik.vn`).

#### Ngày 48 (Tuần 7 | Pillar 3 | Phối Đồ Tiểu Thư)
- **Search Intent:** Informational — Độc giả yêu thời trang tìm hiểu dự báo xu hướng trang sức và phụ kiện nữ nổi bật trong năm 2027.
- **Từ khóa chính:** `xu hướng phụ kiện trang sức nữ 2027`
- **Từ khóa phụ:** `trend trang sức nữ năm 2027`, `dây chuyền chữ cái có còn hot không`, `xu hướng xà cừ và charm nơ`, `màu kim loại lên ngôi 2027`, `xu hướng quà tặng trang sức`
- **Chủ đề & Định hướng viết bài:** **Bài Pillar dự báo năm 2027** (rất hợp thời điểm cuối T12/2026 — cực dễ thu hút backlink và chia sẻ xã hội!). Kết nối dữ liệu Google Trends thực tế (`coquette core +150%`, `coquette decor +250%`, `vòng tay charm` đỉnh 100, `phong cách tiểu thư` 52). Internal link về 5 SKU và hé lộ 3 danh mục sắp ra mắt.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 6 Xu Hướng Phụ Kiện & Trang Sức Nữ Lên Ngôi Năm 2027 (Cập Nhật Theo Dữ Liệu Tìm Kiếm)
  - `H2`: Trang sức cá nhân hóa chữ cái A–Z tiếp tục giữ ngôi đầu
    - `H3`: Từ chữ cái trơn sang phối charm câu chuyện (nơ, sao, trái tim)
    - `H3`: Nhu cầu quà tặng ý nghĩa dưới 400K gia tăng mạnh ở giới trẻ
  - `H2`: Sự trỗi dậy của xà cừ ánh ngọc, đá hồng pastel và mixed-metal
    - `H3`: Vỏ trai bướm trắng tự nhiên (White Mother-of-Pearl) thay thế mặt kim loại trơn
    - `H3`: Xu hướng kết hợp Gold ấm và Silver lạnh trong cùng outfit
  - `H2`: Mở rộng từ dây chuyền sang bộ phụ kiện đồng bộ (vòng tay charm, khuyên tai nơ)
    - `H3`: Những dòng phụ kiện Kitten Charm đang ấp ủ ra mắt năm 2027
    - `H3`: Cách cập nhật tủ phụ kiện 2027 thông minh mà không tốn kém
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam 2026 (`trends.google.com`); Vogue (`vogue.com`) & Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — dự báo xu hướng trang sức 2027; Lộ trình sản phẩm Kitten Charm (`data/content.json`).

#### Ngày 49 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational / Commercial — Người mua kiểm tra độ bền thực tế của thép titan mạ vàng 18K trước khi quyết định chi tiền (320k–360k).
- **Từ khóa chính:** `thép titan mạ vàng 18k có bền màu không`
- **Từ khóa phụ:** `dây chuyền thép titan có bị đen không`, `titan mạ vàng có gây dị ứng không`, `ưu nhược điểm thép titan mạ vàng`, `cách nhận biết titan xịn`, `dây chuyền thép titan`
- **Chủ đề & Định hướng viết bài:** **Bài E-E-A-T trụ cột số 1 cho Pillar 4!** Minh bạch hóa thông tin vật liệu trong `data/content.json`: *Nova Oval Initial*, *Seashell Whisper*, *Twin Charm Duo* dùng **dây thép titan mạ vàng**. Giải thích cơ chế chống gỉ của thép không gỉ/titanium steel và giới hạn thực tế của lớp mạ (không nói quá "bền vĩnh viễn"!).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Thép Titan Mạ Vàng 18K Có Bền Màu & Đen Không? Giải Đáp Khách Quan Từ Chuyên Gia
  - `H2`: Dây chuyền "thép titan mạ vàng 18K" thực chất cấu tạo như thế nào?
    - `H3`: Phần lõi thép không gỉ/titan chịu lực, hạn chế gỉ sét
    - `H3`: Lớp mạ vàng 18K tạo sắc ánh vàng sang trọng và bảo vệ bề mặt
  - `H2`: Thép titan mạ vàng có bị đen, xỉn màu hay gây dị ứng không?
    - `H3`: Độ bền màu thực tế phụ thuộc vào mồ hôi, hóa chất và tần suất đeo
    - `H3`: Lời khuyên trung thực: khi nào nên tháo dây để kéo dài tuổi thọ lớp mạ?
  - `H2`: Các mẫu dây chuyền dây thép titan nổi bật tại Kitten Charm
    - `H3`: Seashell Whisper (dây mì), Nova Oval Initial (dây bi) & Twin Charm Duo
    - `H3`: Chính sách đổi mới 3 tháng nếu lỗi chất lượng và bảo hành kỹ thuật 6 tháng
- **Nguồn tham khảo phù hợp:** Wikipedia (`en.wikipedia.org`) — mục *Surgical Stainless Steel / Titanium Steel* & *Gold Plating*; Thông số vật liệu chính xác của Kitten Charm (`data/content.json`).

#### Ngày 50 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Đọc thấy cụm từ "đồng thân thiện môi trường mạ vàng thật" trên trang SP Kitten Charm, khách muốn hiểu chất liệu này có an toàn và tốt hơn hợp kim rẻ tiền không.
- **Từ khóa chính:** `đồng thân thiện môi trường mạ vàng thật là gì`
- **Từ khóa phụ:** `eco-friendly gold plated copper là gì`, `đồng mạ vàng thật có an toàn cho da không`, `khác gì hợp kim kẽm rẻ tiền`, `độ bền lớp mạ vàng thật`, `trang sức mạ vàng thật`
- **Chủ đề & Định hướng viết bài:** **Bài E-E-A-T hiếm đối thủ nào tại VN giải thích tử tế!** Cả 5 SKU Kitten Charm đều dùng mặt charm (hoặc toàn bộ dây ở *Coquette* & *Velvet Heart*) từ **đồng thân thiện môi trường mạ vàng thật**. Nêu rõ lý do ngành trang sức thời trang chọn lõi đồng tinh luyện (bắt chi tiết sắc nét hơn, bám lớp mạ tốt hơn hợp kim kẽm) và hạn chế các kim loại nặng gây hại.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Đồng Thân Thiện Môi Trường Mạ Vàng Thật Là Gì? Vì Sao Được Dùng Cho Trang Sức Charm?
  - `H2`: Hiểu đúng về lõi đồng thân thiện môi trường trong chế tác trang sức
    - `H3`: Lợi thế tạo hình chi tiết tinh xảo (nơ mảnh, chữ cái thư pháp, chấu đá nhỏ)
    - `H3`: Điểm khác biệt so với hợp kim kẽm/thiếc rẻ tiền trên thị trường
  - `H2`: Lớp "mạ vàng thật" (Real Gold-Plated) mang lại giá trị gì?
    - `H3`: Ánh vàng tự nhiên dịu mắt, không ngả vàng đồng gắt
    - `H3`: Độ bám màu ổn định khi đi kèm thói quen bảo quản đúng cách
  - `H2`: Ai nên chọn dòng đồng mạ vàng thật & cách chăm sóc chuẩn nhất
    - `H3`: Cách kiểm chứng chất lượng và chính sách bảo hành 6 tháng Kitten Charm
    - `H3`: Lưu ý tránh tiếp xúc nước hoa/hóa chất và luôn cất túi chống oxy hóa
- **Nguồn tham khảo phù hợp:** Wikipedia (`en.wikipedia.org`) — mục *Gold-plated copper / Brass Jewelry*; Tiêu chuẩn an toàn kim loại trang sức EU REACH (châu Âu); Mô tả vật liệu thực tế Kitten Charm (`data/content.json`).

#### Ngày 51 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Hiểu rõ đặc tính của xà cừ tự nhiên (vỏ trai bướm trắng) và phân biệt hàng thật – giả, hiểu vì sao mặt sau không hoàn hảo tuyệt đối.
- **Từ khóa chính:** `vỏ trai bướm trắng xà cừ tự nhiên có đặc điểm gì`
- **Từ khóa phụ:** `mother of pearl là gì`, `cách phân biệt xà cừ thật và nhựa giả`, `vì sao mặt sau vỏ xà cừ không đều`, `ý nghĩa ánh ngũ sắc xà cừ`, `seashell whisper`
- **Chủ đề & Định hướng viết bài:** **Xử lý trực tiếp `craftNote` thực tế trên `Seashell Whisper` (`data/content.json`)!** Biến một lưu ý nhạy cảm (*"mặt sau vỏ sò có thể có độ dày không đều hoặc vết xước tự nhiên nhẹ"*) thành **dấu hiệu xác thực hàng thật thủ công**. Tăng độ tin cậy (Trustworthiness — chữ T trong E-E-A-T) vượt bậc!
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Xà Cừ Tự Nhiên (Vỏ Trai Bướm Trắng) Là Gì? Cách Nhận Biết Hàng Thật & Ý Nghĩa
  - `H2`: Quá trình hình thành ánh ngũ sắc kỳ diệu của White Mother-of-Pearl
    - `H3`: Lớp xà cừ (Nacre) tự nhiên bên trong vỏ trai bướm trắng
    - `H3`: Vì sao không bao giờ có hai mặt xà cừ tự nhiên giống hệt nhau?
  - `H2`: 4 cách phân biệt xà cừ tự nhiên thật và nhựa resin giả xà cừ
    - `H3`: Cảm nhận độ mát lạnh khi chạm tay & hiệu ứng chuyển màu dưới nắng
    - `H3`: Dấu vết mặt sau cắt thủ công — đặc trưng riêng của vỏ trai thật
  - `H2`: Cẩm nang chăm sóc mặt xà cừ của Seashell Whisper & Nova Oval Initial
    - `H3`: Xà cừ nhạy cảm với axit, nước hoa và nhiệt độ cao ra sao?
    - `H3`: Quy trình lau khô bằng khăn mềm không xơ sau mỗi lần đeo
- **Nguồn tham khảo phù hợp:** GIA (`gia.edu`) — chuyên mục *Pearl & Mother-of-Pearl Identification*; Wikipedia (`en.wikipedia.org`) — *Nacre*; `craftNote` chính thức trên sản phẩm `Seashell Whisper` (`data/content.json`).

#### Ngày 52 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Hiểu đúng về đá Zircon / Cubic Zirconia (CZ) và pha lê hồng cắt facet đang đính trên cả 5 mẫu dây chuyền chữ cái Kitten Charm.
- **Từ khóa chính:** `đá zircon CZ và pha lê hồng khác gì kim cương nhân tạo`
- **Từ khóa phụ:** `cubic zirconia CZ là gì`, `cách vệ sinh đá CZ luôn sáng lấp lánh`, `đá pha lê hồng cắt facet`, `tại sao đá zircon bắt sáng đẹp`, `đá đính chữ cái`
- **Chủ đề & Định hướng viết bài:** Giải thích dễ hiểu, không sa đà hóa học khô khan, giúp người mua hiểu rõ vì sao đá CZ và pha lê hồng cắt facet lại lấp lánh đẹp mắt trong mức giá 320k–380k. Nhấn mạnh mẹo vệ sinh để đá không bị mờ do bám bụi mỹ phẩm/kem nền.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Đá Zircon CZ & Pha Lê Hồng Cắt Facet Là Gì? Bí Quyết Giữ Đá Luôn Lấp Lánh
  - `H2`: Phân biệt nhanh Cubic Zirconia (CZ), pha lê và kim cương nhân tạo
    - `H3`: Độ chiết suất ánh sáng và hiệu ứng "lửa" cầu vồng của đá CZ
    - `H3`: Vai trò của giác cắt facet đối với mặt tim hồng Velvet Heart Letter
  - `H2`: Vì sao đá CZ lại trở thành lựa chọn vàng cho trang sức thời trang?
    - `H3`: Trong suốt, độ cứng tốt (8–8.5 Mohs) và giá thành dễ tiếp cận
    - `H3`: Phù hợp để đính lên mặt chữ cái A–Z kích thước nhỏ tinh xảo
  - `H2`: 3 mẹo nhỏ làm sáng lại mặt đá CZ bị mờ tại nhà
    - `H3`: Lau nhẹ bằng khăn mềm thấm nước ấm pha cực loãng xà phòng dịu nhẹ
    - `H3`: Tránh bôi kem chống nắng hoặc xịt keo tóc trực tiếp lên mặt đá
- **Nguồn tham khảo phù hợp:** GIA (`gia.edu`) — chuyên mục *Cubic Zirconia (CZ)*; PNJ Blog (`pnj.com.vn`) — kiến thức đá CZ & trang sức đính đá; Mô tả vật liệu đá CZ trên 5 SKU Kitten Charm (`data/content.json`).

#### Ngày 53 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Commercial — Khách hàng đang so sánh giữa mua **dây chuyền bạc S925** (ở Cara Luna, Shimmer, Gix giá 800k–1.9M) hay **mạ vàng 18K** (Kitten Charm 320k–380k).
- **Từ khóa chính:** `so sánh dây chuyền mạ vàng 18k và bạc S925`
- **Từ khóa phụ:** `nên mua dây chuyền bạc S925 hay mạ vàng 18k`, `mạ vàng 18k có dễ xỉn hơn bạc không`, `ngân sách 350k chọn chất liệu nào`, `ưu nhược điểm từng loại`, `giá dây chuyền bạc nữ`
- **Chủ đề & Định hướng viết bài:** **Bài đánh thẳng vào tâm lý do dự trước đối thủ Cara Luna!** Khách quan, công bằng (tôn trọng ưu điểm đánh bóng lại được của bạc S925, đồng thời chỉ rõ ưu thế giá mềm, ánh vàng sang ấm và độ đa dạng charm chữ cái coquette của Kitten Charm!). Kèm bảng so sánh 6 tiêu chí.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: So Sánh Dây Chuyền Mạ Vàng 18K Và Bạc S925: Ngân Sách 350K Nên Chọn Loại Nào?
  - `H2`: Bảng so sánh tổng quan 6 tiêu chí giữa mạ vàng 18K và bạc S925
    - `H3`: Màu sắc thẩm mỹ, độ bền màu và khả năng bị oxy hóa
    - `H3`: Mức giá, tính đa dạng thiết kế charm và chi phí bảo dưỡng
  - `H2`: Khi nào bạn nên chọn dây chuyền bạc S925?
    - `H3`: Yêu thích sắc trắng ánh bạc, đeo xuyên suốt 24/7 và ngân sách 800K–1.5M+
    - `H3`: Chấp nhận định kỳ vệ sinh/đánh bóng khi bạc bị xỉn lưu huỳnh
  - `H2`: Khi nào bạn nên chọn dây chuyền mạ vàng 18K thời trang (320K–380K)?
    - `H3`: Mê sắc vàng ấm sang chảnh, dễ thay đổi phong cách theo từng outfit
    - `H3`: Mua quà tặng sinh nhật tinh tế có sẵn hộp đẹp trong tầm giá dễ chịu
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`dây chuyền bạc nữ` TB 13.5, `giá dây chuyền bạc nữ` Top 69); PNJ Blog (`pnj.com.vn`) — so sánh chất liệu bạc và mạ vàng; Khảo sát giá thực tế Cara Luna (`caraluna.vn`) vs Kitten Charm (`data/content.json`).

#### Ngày 54 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Hướng dẫn từng bước tự vệ sinh dây chuyền đính đá và mặt xà cừ an toàn tại nhà mà không làm hỏng lớp mạ.
- **Từ khóa chính:** `cách vệ sinh dây chuyền đính đá và xà cừ tại nhà`
- **Từ khóa phụ:** `làm sạch dây chuyền mạ vàng bằng gì`, `có nên dùng kem đánh răng vệ sinh trang sức`, `cách lau mặt xà cừ đúng cách`, `mẹo làm sáng đá CZ`, `vệ sinh trang sức đúng cách`
- **Chủ đề & Định hướng viết bài:** Đập tan các mẹo truyền miệng **sai lầm nguy hiểm** trên mạng (như dùng kem đánh răng có hạt mài mòn, chanh/giấm hoặc ngâm baking soda lên xà cừ & mạ vàng!). Đưa quy trình 3 bước chuẩn an toàn + đánh dấu JSON-LD `FAQPage`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Vệ Sinh Dây Chuyền Đính Đá & Mặt Xà Cừ Tại Nhà An Toàn, Không Bong Lớp Mạ
  - `H2`: 3 mẹo vệ sinh truyền miệng TUYỆT ĐỐI KHÔNG dùng cho mạ vàng & xà cừ
    - `H3`: Kem đánh răng (hạt mài mòn làm trầy lớp mạ vàng & mặt xà cừ)
    - `H3`: Chanh, giấm, cồn nồng độ cao và nước tẩy rửa mạnh
  - `H2`: Quy trình 3 bước làm sạch dịu nhẹ an toàn trong 5 phút
    - `H3`: Bước 1: Dùng khăn microfiber khô lau nhẹ bụi dầu trên bề mặt dây
    - `H3`: Bước 2: Dùng tăm bông thấm nước ấm cực dịu lau quanh chấu đá CZ
    - `H3`: Bước 3: Thấm khô hoàn toàn trước khi cất vào túi chống oxy hóa
  - `H2`: Bao lâu nên vệ sinh dây chuyền một lần?
    - `H3`: Với món đeo hàng ngày vs món đeo đi tiệc thỉnh thoảng
    - `H3`: Dấu hiệu nên gửi bảo hành kỹ thuật thay vì tự xử lý ở nhà
- **Nguồn tham khảo phù hợp:** GIA (`gia.edu`) — khuyến nghị làm sạch ngọc trai/xà cừ & trang sức đá; PNJ Blog (`pnj.com.vn`) — lưu ý vệ sinh trang sức mạ; Chính sách bảo quản Kitten Charm (`data/content.json`).

#### Ngày 55 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Khách thắc mắc vì sao dây chuyền mới đeo vài tuần đã xuống màu nhanh và muốn tìm nguyên nhân cụ thể để phòng tránh.
- **Từ khóa chính:** `7 thói quen khiến dây chuyền mạ vàng nhanh xỉn màu`
- **Từ khóa phụ:** `vì sao dây chuyền mới mua bị đổi màu`, `xịt nước hoa lên dây chuyền có sao không`, `mồ hôi muối có làm xỉn vàng mạ`, `mẹo đeo bền màu`, `lỗi bảo quản trang sức`
- **Chủ đề & Định hướng viết bài:** Dạng bài checklist cảnh báo cực dễ lan truyền trên Facebook/TikTok/Zalo! Liệt kê 7 thói quen đời thường mà hầu hết cô gái đều vô tình mắc phải (xịt nước hoa lên cổ, thoa kem dưỡng ẩm, để trong phòng tắm ẩm, đeo khi đi ngủ, tập gym...). Internal link về bài bảo quản Ngày 5.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 7 Thói Quen Vô Tình Khiến Dây Chuyền Mạ Vàng Nhanh Xỉn Màu (Rất Nhiều Nàng Mắc Phải!)
  - `H2`: Nhóm thói quen liên quan đến mỹ phẩm và hóa chất hàng ngày
    - `H3`: Xịt nước hoa, keo xịt tóc trực tiếp lên vùng cổ khi đang đeo dây
    - `H3`: Thoa kem dưỡng thể, kem chống nắng chưa khô đã cài dây chuyền
  - `H2`: Nhóm thói quen sinh hoạt làm tăng tốc quá trình oxy hóa
    - `H3`: Đeo khi tắm nước nóng, đi bơi, đi biển hoặc tập thể dục ra nhiều mồ hôi
    - `H3`: Không tháo dây khi đi ngủ khiến dây dễ đứt móc và cọ xát
  - `H2`: Nhóm thói quen cất giữ sai cách trong phòng ngủ
    - `H3`: Treo trang sức ngay trong nhà tắm hoặc gần cửa sổ ẩm ướt
    - `H3`: Để lẫn nhiều sợi chung một hộp không có túi chống oxy hóa
- **Nguồn tham khảo phù hợp:** PNJ Blog (`pnj.com.vn`) — nguyên nhân trang sức bị xỉn màu; Tài liệu `care` chính thức của Kitten Charm (`data/content.json`).

#### Ngày 56 (Tuần 8 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Độc giả tò mò ý nghĩa biểu tượng của 4 motif chủ đạo: chiếc nơ, trái tim, ngôi sao và vỏ sò trong văn hóa trang sức & thời trang.
- **Từ khóa chính:** `ý nghĩa biểu tượng nơ, trái tim, ngôi sao và vỏ sò`
- **Từ khóa phụ:** `biểu tượng chiếc nơ trong thời trang coquette`, `ý nghĩa charm ngôi sao Bắc Đẩu`, `charm vỏ sò đại diện cho điều gì`, `chọn charm theo thông điệp`, `ý nghĩa trang sức`
- **Chủ đề & Định hướng viết bài:** **Bài Storytelling thương hiệu tuyệt đẹp**, gắn liền cả 5 SKU Kitten Charm! Người đọc vừa thỏa mãn sự tò mò văn hóa, vừa muốn sở hữu ngay chiếc charm mang biểu tượng đại diện cho bản thân hoặc gửi lời chúc cho người thương.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Ý Nghĩa Biểu Tượng Nơ, Trái Tim, Ngôi Sao & Vỏ Sò Trên Trang Sức Charm
  - `H2`: Biểu tượng chiếc nơ & trái tim — Ngôn ngữ của tính nữ và yêu thương
    - `H3`: Chiếc nơ (Coquette Letter Edit): Sự duyên dáng, kết nối và nâng niu
    - `H3`: Trái tim pha lê (Velvet Heart Letter & Twin Charm Duo): Tình yêu ngọt ngào, ấm áp
  - `H2`: Biểu tượng ngôi sao & vỏ sò xà cừ — Khát vọng tỏa sáng và tự do
    - `H3`: Ngôi sao Bắc Đẩu (Nova Oval Initial): Dẫn lối bình an và rực rỡ
    - `H3`: Vỏ sò xà cừ (Seashell Whisper): Vẻ đẹp tinh khôi, tự nhiên và chữa lành
  - `H2`: Mẹo chọn biểu tượng charm làm quà gửi gắm lời chúc ý nghĩa
    - `H3`: Gợi ý ghép chữ cái A–Z cùng biểu tượng tương ứng cho từng cột mốc
    - `H3`: Tóm tắt bảng thông điệp tặng quà trong 1 giây
- **Nguồn tham khảo phù hợp:** Wikipedia (`en.wikipedia.org`) — mục *Symbolism in Jewelry* (Bow, Heart, North Star, Seashell); PNJ Blog (`pnj.com.vn`); 5 thiết kế Kitten Charm (`data/content.json`).

#### Ngày 57 (Tuần 9 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Người có làn da nhạy cảm lo lắng đeo dây chuyền mạ vàng bị ngứa cổ, nổi mẩn đỏ và tìm giải pháp an toàn.
- **Từ khóa chính:** `da nhạy cảm có đeo được dây chuyền mạ vàng không`
- **Từ khóa phụ:** `trang sức không gây ngứa cổ`, `nguyên nhân dị ứng trang sức`, `cách chọn dây chuyền cho da nhạy cảm`, `lưu ý với niken trong trang sức`, `an toàn da nhạy cảm`
- **Chủ đề & Định hướng viết bài:** E-E-A-T trung thực về sức khỏe da: giải thích thủ phạm chính gây ngứa thường là **niken (nickel)** hoặc mồ hôi tích tụ dưới dây bẩn. Nêu rõ ưu điểm thép titan + đồng thân thiện môi trường mạ vàng thật của Kitten Charm và khuyến cáo ai dị ứng kim loại nặng vẫn nên test nhẹ hoặc chọn vàng/bạc nguyên chất.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Da Nhạy Cảm Có Đeo Được Dây Chuyền Mạ Vàng Không? 5 Mẹo Tránh Ngứa & Kích Ứng
  - `H2`: Thủ phạm thực sự khiến cổ bị ngứa đỏ khi đeo dây chuyền
    - `H3`: Phản ứng da với tạp chất niken (nickel) trong hợp kim rẻ tiền
    - `H3`: Vi khuẩn, mồ hôi muối và bụi mỹ phẩm đọng lại ở mắt xích dây
  - `H2`: Lời khuyên chọn chất liệu an toàn cho cô nàng da nhạy cảm
    - `H3`: Ưu tiên dây thép titan và đồng thân thiện môi trường mạ vàng thật
    - `H3`: Trung thực: trường hợp dị ứng cơ địa đặc biệt nên cân nhắc vàng/bạc nguyên chất
  - `H2`: 5 mẹo đeo trang sức êm ái suốt ngày dài không lo khó chịu
    - `H3`: Vệ sinh nhẹ vùng cổ và giữ dây chuyền khô ráo khi trời nóng ẩm
    - `H3`: Thử đeo 1–2 giờ lần đầu nếu bạn từng có tiền sử dị ứng phụ kiện
- **Nguồn tham khảo phù hợp:** Mayo Clinic / Học viện Da liễu Hoa Kỳ (`aad.org`) — tài liệu *Nickel Allergy & Jewelry Dermatitis*; Thông số chất liệu Kitten Charm (`data/content.json`).

#### Ngày 58 (Tuần 9 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational — Người dùng đang gặp tình trạng sợi dây chuyền mảnh bị rối thành nút thắt và cần mẹo gỡ nhanh mà không làm đứt dây.
- **Từ khóa chính:** `cách gỡ dây chuyền mảnh bị rối cực nhanh`
- **Từ khóa phụ:** `mẹo gỡ dây chuyền bị thắt nút`, `cách bảo quản dây chuyền khi đi du lịch`, `chống rối khi đeo nhiều tầng dây chuyền`, `túi zip đựng trang sức`, `gỡ rối vòng cổ`
- **Chủ đề & Định hướng viết bài:** Bài mẹo vặt evergreen có lượng tìm kiếm ổn định quanh năm và rất dễ giữ chân người đọc lâu! Gắn khéo lợi ích của túi chống oxy hóa tặng kèm của Kitten Charm và mẹo ống hút khi mang đi du lịch.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 4 Cách Gỡ Dây Chuyền Mảnh Bị Rối Cực Nhanh & Không Lo Đứt Gãy Trong 2 Phút
  - `H2`: Tuyệt đối không kéo mạnh khi dây chuyền mảnh bị thắt nút!
    - `H3`: Vì sao kéo căng khiến mắt dây mì/dây bi biến dạng hoặc đứt khóa?
    - `H3`: Chuẩn bị 2 cây kim đầu tù/tăm nhọn và một bề mặt phẳng sáng màu
  - `H2`: 4 bước gỡ rối dây chuyền nhanh gọn tại nhà
    - `H3`: Mở chốt khóa trước rồi thả lỏng nút thắt từ tâm ra ngoài
    - `H3`: Dùng một giọt dầu em bé (baby oil) khi nút thắt quá chặt rồi lau sạch lại
  - `H2`: Mẹo chống rối khi đi du lịch & cất giữ tại nhà
    - `H3`: Luồn nửa sợi dây qua ống hút giấy ngắn trước khi khóa lại
    - `H3`: Để riêng từng sợi vào túi chống oxy hóa tặng kèm Kitten Charm
- **Nguồn tham khảo phù hợp:** Good Housekeeping (`goodhousekeeping.com`) — mẹo gỡ rối trang sức; Hướng dẫn sử dụng túi chống oxy hóa Kitten Charm (`data/content.json`).

#### Ngày 59 (Tuần 9 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational / Commercial — Người mua thắc mắc vì sao trên sàn TMĐT có dây chuyền chữ cái chỉ 30k–50k trong khi shop thiết kế bán 320k–380k, khác nhau ở điểm gì?
- **Từ khóa chính:** `cách phân biệt dây chuyền mạ vàng cao cấp và hàng rẻ tiền`
- **Từ khóa phụ:** `dấu hiệu nhận biết lớp mạ vàng mỏng`, `độ hoàn thiện móc khóa và tăng đơ`, `vì sao trang sức 50k dễ đen cổ`, `mẹo kiểm tra đá đính chắc`, `dây chuyền 350k vs 50k`
- **Chủ đề & Định hướng viết bài:** **Bài bảo vệ giá trị thương hiệu cực đắt giá!** Thay vì hạ giá chạy đua với hàng 50k, giáo dục thị trường bằng 5 tiêu chí kiểm tra mắt thường (độ sắc cạnh chữ cái, nước mạ vàng 18K, chấu giữ đá, khóa cài/tăng đơ, hộp quà & bảo hành 6 tháng).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Dây Chuyền Mạ Vàng 350K Khác Gì Hàng 50K? 5 Cách Phân Biệt Bằng Mắt Thường
  - `H2`: Tại sao nhiều mẫu dây chuyền nhìn ảnh giống nhau nhưng giá chênh gấp 6–7 lần?
    - `H3`: Sự khác biệt nằm ở lõi kim loại, độ dày lớp mạ và chất lượng đá
    - `H3`: Chi phí tuyển chọn thủ công (đặc biệt với vỏ xà cừ tự nhiên) & chính sách bảo hành
  - `H2`: 5 dấu hiệu nhận biết dây chuyền mạ vàng có độ hoàn thiện tốt
    - `H3`: Sắc vàng dịu sang, không vàng gắt giả hay loang màu ở mặt sau
    - `H3`: Cạnh charm chữ cái mài nhẵn, không cấn xước da hay mắc sợi áo
    - `H3`: Đá CZ đính đều và khóa tăng đơ đóng mở chắc tay
  - `H2`: Bảng giá trị tổng thể khi mua tại shop uy tín (hộp quà + bảo hành)
    - `H3`: Đổi trả 7 ngày, đổi mới 3 tháng & bảo hành kỹ thuật 6 tháng tại Kitten Charm
    - `H3`: So sánh chi phí thực tế trên mỗi lần đeo trong 1 năm
- **Nguồn tham khảo phù hợp:** Chính sách chất lượng & bảo hành Kitten Charm (`data/content.json`); Kiến thức tiêu chuẩn xi mạ trang sức (Wikipedia `en.wikipedia.org` — *Gold plating*).

#### Ngày 60 (Tuần 9 | Pillar 4 | Chất Liệu & Bảo Quản)
- **Search Intent:** Informational / Transactional — Khách hàng chuẩn bị thanh toán muốn đọc rõ, minh bạch toàn bộ chính sách đổi trả 7 ngày, đổi mới 3 tháng và bảo hành 6 tháng tại Kitten Charm.
- **Từ khóa chính:** `quy tắc chăm sóc và bảo hành trang sức tại Kitten Charm`
- **Từ khóa phụ:** `bảo hành kỹ thuật 6 tháng là gì`, `đổi mới 3 tháng lỗi chất lượng`, `quy trình đổi trả 7 ngày`, `mẹo giữ túi chống oxy hóa`, `chính sách Kitten Charm`
- **Chủ đề & Định hướng viết bài:** **Bài củng cố Trust (niềm tin) cuối Tháng 2!** Diễn giải cực rõ ràng, dễ hiểu, không gài chữ nhỏ cho toàn bộ chính sách có sẵn trong `data/content.json`. Giúp khách hàng an tâm đặt Pre-order và hoàn thiện Pillar 4.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Chính Sách Chăm Sóc, Đổi Trả & Bảo Hành 6 Tháng Tại Kitten Charm (Minh Bạch A–Z)
  - `H2`: 3 lớp bảo vệ quyền lợi dành cho mọi đơn hàng Kitten Charm
    - `H3`: Đổi trả trong 7 ngày (nguyên vẹn, đủ hộp & phụ kiện)
    - `H3`: Đổi mới miễn phí trong 3 tháng đối với lỗi chất lượng
    - `H3`: Bảo hành sửa chữa/thay thế kỹ thuật miễn phí trong 6 tháng
  - `H2`: Các trường hợp áp dụng & không áp dụng bảo hành
    - `H3`: Lỗi kỹ thuật, lỗi móc khóa hoặc bung đá tự nhiên do nhà sản xuất
    - `H3`: Lưu ý với hao mòn oxy hóa tự nhiên hoặc dấu vết mặt sau vỏ xà cừ thật
  - `H2`: Cách liên hệ hỗ trợ nhanh nhất (Hotline / Zalo / Chat website)
    - `H3`: Những thông tin cần chuẩn bị (mã đơn hàng + ảnh/video mở hộp)
    - `H3`: Thời gian xử lý & giao đổi hỏa tốc tại Quận 7, TP.HCM
- **Nguồn tham khảo phù hợp:** Toàn bộ điều khoản `warranty`, `care`, `packaging` và thông tin liên hệ chính thức của Kitten Charm (`data/content.json`).

---

### THÁNG 3 (Ngày 61 – Ngày 90): Phủ Rộng Phễu Quà Tặng Theo Tuổi/Dịp Lễ, Local SEO TP.HCM / Quận 7 & Đón Đầu Danh Mục Sắp Ra Mắt

#### Ngày 61 (Tuần 9 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Người mua (bạn trai, bố mẹ, bạn bè) tìm quà sinh nhật đúng gu ngọt ngào, giá mềm cho các bạn nữ tuổi 18–20.
- **Từ khóa chính:** `quà sinh nhật cho bạn gái 18–20 tuổi ý nghĩa`
- **Từ khóa phụ:** `quà sinh nhật nữ sinh viên`, `quà sinh nhật tuổi 18 cho con gái`, `quà sinh nhật tuổi 20 lãng mạn`, `gợi ý trang sức dưới 400k`, `quà cột mốc tuổi 18`
- **Chủ đề & Định hướng viết bài:** Phủ tệp đầu tiên của nhóm khách 16–35 tuổi! Tuổi 18–20 là cột mốc chuyển từ học sinh sang sinh viên nên rất thích các món quà đánh dấu sự trưởng thành nhưng vẫn ngọt ngào trẻ trung (`Coquette Letter Edit` 340k & `Seashell Whisper` 320k).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Sinh Nhật Cho Bạn Gái 18–20 Tuổi: 10 Gợi Ý Đánh Dấu Cột Mốc Tuổi Mới Thật Ngọt
  - `H2`: Tâm lý nhận quà của cô gái ở cột mốc tuổi 18–20
    - `H3`: Thích vẻ đẹp nữ tính, dễ chụp ảnh kỷ niệm đăng mạng xã hội
    - `H3`: Trân trọng ý nghĩa hơn giá tiền đắt đỏ
  - `H2`: Top gợi ý quà sinh nhật tuổi 18–20 dễ khiến nàng rung động
    - `H3`: Dây chuyền charm nơ Coquette Letter Edit (340K) — Xinh như công chúa
    - `H3`: Dây chuyền xà cừ Seashell Whisper (320K) — Nhẹ nhàng đi học đại học
    - `H3`: Ý tưởng ghép quà: trang sức chữ cái + máy ảnh film/hoa khô/thiệp tay
  - `H2`: Lưu ý đặt quà và viết lời chúc mừng tuổi 18–20 ý nghĩa
    - `H3`: Gợi ý lời chúc bước sang tuổi mới tự tin, rực rỡ
    - `H3`: Cách đặt Pre-order chữ cái A–Z sớm và áp mã KITTEN10
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, `quà sinh nhật cho nữ` TB 53.6); Bảng giá & SKU Kitten Charm (`data/content.json`).

#### Ngày 62 (Tuần 9 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm quà sinh nhật tinh tế, thanh lịch, nhìn trưởng thành hơn cho bạn gái hoặc phụ nữ tuổi 25–30 đi làm.
- **Từ khóa chính:** `quà sinh nhật cho phụ nữ 25–30 tuổi tinh tế`
- **Từ khóa phụ:** `tặng quà sinh nhật cho bạn gái đi làm`, `quà sinh nhật tuổi 25 nữ`, `món quà nhỏ nhưng sang cho phụ nữ`, `chọn dây chuyền nữ thanh lịch`, `quà sang chảnh dưới 500k`
- **Chủ đề & Định hướng viết bài:** Phân khúc **25–30 tuổi** là tệp có khả năng chi trả tốt nhất và dễ mua combo/quà hộp chỉnh chu. Nhấn mạnh thiết kế có chiều sâu và thanh lịch (`Nova Oval Initial` 360k & `Velvet Heart Letter` 380k), tránh nhắc từ khóa "học sinh/rẻ tiền".
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Sinh Nhật Cho Phụ Nữ 25–30 Tuổi: Tinh Tế, Đúng Gu & Nâng Tầm Khí Chất
  - `H2`: Điều gì tạo nên sức hút của món quà ở độ tuổi 25–30?
    - `H3`: Ưu tiên tính ứng dụng cao: dễ phối đồ công sở lẫn tiệc tối
    - `H3`: Độ hoàn thiện chỉn chu từ chất liệu đến hộp quà đóng gói
  - `H2`: Gợi ý những mẫu quà trang sức thanh lịch nhất cho nàng 25–30
    - `H3`: Nova Oval Initial (360K) — Xà cừ tia sao sang nhẹ kiểu Old Money
    - `H3`: Velvet Heart Letter (380K) — Điểm nhấn lấp lánh cho buổi tiệc tối
    - `H3`: Gợi ý tặng kèm combo 2 mẫu (giảm 10% món thấp nhất + freeship Q7)
  - `H2`: Bí quyết chọn màu Gold/Silver hợp tủ đồ phụ nữ trưởng thành
    - `H3`: Ưu tiên sắc Gold 18K ấm áp đi cùng sơ mi lụa và blazer
    - `H3`: Cách ghi thiệp sinh nhật tinh tế, trưởng thành
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) — cẩm nang quà tặng phụ nữ hiện đại; Tham chiếu Dot Dot Gem (`dotdotgem.com`); Thông số Kitten Charm (`data/content.json`).

#### Ngày 63 (Tuần 9 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm quà sinh nhật nhẹ nhàng, trang nhã để tặng chị gái, em gái hoặc đồng nghiệp nữ tuổi 30–35.
- **Từ khóa chính:** `quà sinh nhật cho chị em gái tuổi 30–35`
- **Từ khóa phụ:** `quà sinh nhật cho chị gái ý nghĩa`, `tặng em gái sinh nhật nên mua gì`, `quà trang sức thanh lịch tuổi 30`, `quà tặng nhẹ nhàng không phô trương`, `dây chuyền mặt xà cừ`
- **Chủ đề & Định hướng viết bài:** Phủ kín **đầu trên của tệp 16–35 tuổi**! Phụ nữ 30–35 không cần nơ quá điệu mà chuộng nét sáng nhẹ, tinh tế và ý nghĩa gia đình/tên riêng (`Nova Oval Initial` khắc tia sao + xà cừ tự nhiên hoặc `Seashell Whisper`).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Sinh Nhật Cho Chị Em Gái Tuổi 30–35: Nhẹ Nhàng, Thanh Lịch & Đầy Ý Nghĩa
  - `H2`: Cách chọn trang sức làm quà cho phụ nữ 30–35 không bị "quá trẻ" hay "quá già"
    - `H3`: Chọn thiết kế cổ điển vượt thời gian như mặt oval xà cừ
    - `H3`: Ý nghĩa gắn kết gia đình qua chữ cái đầu tên riêng
  - `H2`: Hai mẫu dây chuyền Kitten Charm hợp nhất cho chị gái & đồng nghiệp 30–35
    - `H3`: Nova Oval Initial (360K) — Tinh tế kiểu Parisian Chic
    - `H3`: Seashell Whisper (320K) — Dịu mắt và tôn da tự nhiên
  - `H2`: Lưu ý về hộp quà và chính sách đổi trả 7 ngày khi mua tặng
    - `H3`: An tâm hơn với quyền lợi bảo hành kỹ thuật 6 tháng
    - `H3`: Gợi ý lời chúc sinh nhật trang nhã gửi chị/em gái
- **Nguồn tham khảo phù hợp:** PNJ Blog (`pnj.com.vn`) — gợi ý quà tặng chị gái/phụ nữ tuổi 30; Thông số `Nova Oval Initial` & `Seashell Whisper` (`data/content.json`).

#### Ngày 64 (Tuần 10 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial — Nam giới đang tìm hiểu hoặc mới quen bạn gái cần món quà đủ tinh tế để gây thiện cảm nhưng không quá nặng nề/đắt đỏ khiến đối phương ngại.
- **Từ khóa chính:** `quà sinh nhật cho bạn gái mới quen không gây ngại`
- **Từ khóa phụ:** `tặng gì cho crush ngày sinh nhật`, `quà sinh nhật tinh tế dưới 400k cho crush`, `nên tặng dây chuyền hay mỹ phẩm cho bạn gái mới quen`, `quà tặng tạo thiện cảm`, `quà sinh nhật an toàn`
- **Chủ đề & Định hướng viết bài:** Đau điểm tâm lý siêu thực tế của nam giới mua quà cho *crush* hoặc bạn gái mới quen 1–2 tháng! Giải thích mức giá **320k–360k** nằm ngay "vùng vàng" (đủ trang trọng để cô ấy biết bạn có để tâm, không quá đắt để gây áp lực phải đáp lễ). Internal link về `Seashell Whisper` và `Coquette Letter Edit`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Tặng Quà Sinh Nhật Cho Bạn Gái Mới Quen (Hoặc Crush): Vùng Giá Vàng Không Gây Ngại
  - `H2`: Vì sao 300K–400K là "khoảng giá vàng" cho món quà đầu tiên?
    - `H3`: Đủ tinh tế để ghi điểm, không quá đắt gây áp lực cho người nhận
    - `H3`: Chữ cái đầu tên nàng cho thấy bạn thực sự nhớ và để ý tới cô ấy
  - `H2`: Top 3 mẫu dây chuyền nhẹ nhàng, dễ nhận nhất cho crush/bạn gái mới quen
    - `H3`: Seashell Whisper (320K) — Tinh khôi, ít mang hàm ý quá sâu
    - `H3`: Coquette Letter Edit (340K) — Ngọt ngào, dễ thương
    - `H3`: Tránh tặng nhẫn hoặc đồ quá riêng tư ở giai đoạn mới tìm hiểu
  - `H2`: Cách đưa quà và câu nói ngắn gọn cực ghi điểm
    - `H3`: Viết gì trên thiệp để vừa chân thành vừa tự nhiên?
    - `H3`: Nhớ đặt trước ngày sinh nhật 12–15 ngày để không bị động
- **Nguồn tham khảo phù hợp:** Tâm lý học quà tặng giai đoạn đầu hẹn hò (tổng hợp lifestyle); Google Trends Việt Nam (`quà tặng sinh nhật bạn gái` đỉnh 100 T10); Bảng giá Kitten Charm (`data/content.json`).

#### Ngày 65 (Tuần 10 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Các cặp đôi hoặc bạn thân yêu xa/ở khác thành phố muốn đặt hộp quà kèm thiệp viết tay giao tận cửa người nhận.
- **Từ khóa chính:** `quà sinh nhật cho bạn gái yêu xa ý nghĩa`
- **Từ khóa phụ:** `gửi quà sinh nhật cho người yêu ở xa`, `hộp quà kèm thiệp viết tay giao tận nơi`, `quà tặng nhắc nhớ khi yêu xa`, `dây chuyền chữ cái cặp`, `ship quà toàn quốc`
- **Chủ đề & Định hướng viết bài:** Nhấn mạnh trải nghiệm **"món quà thay bạn ở bên cạnh mỗi ngày"** + dịch vụ **ghi chú viết thiệp tay & đóng hộp bảo vệ chống móp khi ship xa toàn quốc** (freeship toàn quốc từ 990k, phí ship rõ ràng!). Internal link về `Velvet Heart Letter` & `Twin Charm Duo`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Sinh Nhật Cho Bạn Gái Yêu Xa: Cách Gửi Trọn Yêu Thương Qua Hộp Quà Chữ Cái
  - `H2`: Điều người yêu ở xa mong đợi nhất trong ngày sinh nhật
    - `H3`: Một kỷ vật nhỏ có thể chạm vào mỗi sáng khi thức dậy
    - `H3`: Dòng thiệp viết tay ngắn gọn khiến khoảng cách thu hẹp lại
  - `H2`: Gợi ý dây chuyền chữ cái kết nối dành cho cặp đôi yêu xa
    - `H3`: Velvet Heart Letter (380K) — Mang trái tim của bạn đến cạnh nàng
    - `H3`: Twin Charm Duo — Đặt cặp chữ cái đôi gửi hai đầu thành phố
  - `H2`: Quy trình đặt giao quà bất ngờ đến tận tay người nhận ở xa
    - `H3`: Cách điền tên/SĐT người nhận và ghi chú nội dung thiệp + ẩn giá tiền
    - `H3`: Căn thời gian đặt Pre-order trước 15–18 ngày để đúng ngày sinh nhật
- **Nguồn tham khảo phù hợp:** Chính sách đóng gói hộp bảo vệ, ghi chú thiệp & vận chuyển toàn quốc Kitten Charm (`data/content.json`).

#### Ngày 66 (Tuần 10 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Nhóm bạn thân 3–4 cô gái muốn mua set quà đồng điệu cho cả hội (sinh nhật, chia tay tốt nghiệp, du lịch chung).
- **Từ khóa chính:** `quà sinh nhật cho hội bạn thân nữ theo nhóm`
- **Từ khóa phụ:** `tặng quà đồng điệu cho nhóm 3–4 bạn thân`, `set quà dây chuyền đôi chữ cái`, `ưu đãi mua nhiều charm giảm 10%`, `quà nhóm nữ siêu xinh`, `freeship toàn quốc 990k`
- **Chủ đề & Định hướng viết bài:** **Bài tối ưu AOV cực mạnh!** Đơn 3 sản phẩm (ví dụ `320k + 340k + 350k = 1.010.000đ`) **vượt luôn ngưỡng Freeship toàn quốc `990.000đ`**, lại được tự động giảm 10% món thấp nhất + tặng hộp quà riêng khi ghi chú! Viết rõ bài toán tiết kiệm này để kích thích chốt đơn nhóm.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Gợi Ý Set Quà Cho Hội Bạn Thân Nữ (Nhóm 3–4 Người): Đẹp Đồng Điệu & Lợi Nhất
  - `H2`: Vì sao dây chuyền chữ cái A–Z là món quà nhóm "bất bại"?
    - `H3`: Mỗi người giữ 1 chữ cái riêng nhưng vẫn nhìn ra cùng một bộ sưu tập
    - `H3`: Dễ chụp ảnh kỷ niệm nhóm trong tiệc sinh nhật hay chuyến du lịch
  - `H2`: 2 cách phối dây chuyền nhóm siêu xinh cho 3–5 người
    - `H3`: Cùng 1 mẫu thiết kế (vd: Twin Charm Duo hoặc Coquette), khác chữ cái
    - `H3`: Mỗi người 1 mẫu trong BST Kitten Charm nhưng cùng chọn màu Gold/Silver
  - `H2`: Bài toán ưu đãi siêu hời khi đặt nhóm từ 3 sợi trở lên
    - `H3`: Tự động giảm 10% món thấp nhất + đạt mốc freeship toàn quốc từ 990K
    - `H3`: Nhớ ghi chú yêu cầu thêm hộp quà riêng cho từng bạn nhé!
- **Nguồn tham khảo phù hợp:** Cấu hình `shippingConfig` (`freeShippingMin: 990000`) & quy tắc `packaging` Kitten Charm (`data/content.json`).

#### Ngày 67 (Tuần 10 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Informational / Commercial — Người mua thích cá nhân hóa theo chiêm tinh, tìm gợi ý dây chuyền/quà sinh nhật cho các nàng nhóm Lửa & Khí.
- **Từ khóa chính:** `quà sinh nhật cho nàng cung Lửa và cung Khí`
- **Từ khóa phụ:** `chọn trang sức theo 12 cung hoàng đạo`, `quà sinh nhật cho Bạch Dương Sư Tử Nhân Mã`, `quà cho Song Tử Thiên Bình Bảo Bình`, `phụ kiện hợp cung hoàng đạo`, `quà tặng theo cung`
- **Chủ đề & Định hướng viết bài:** Dạng bài cực dễ chia sẻ (shareable) trên mạng xã hội của nữ giới 16–30 tuổi. Ánh xạ tinh thần từng cung hoàng đạo sang 5 mẫu Kitten Charm + gợi ý màu Gold/Silver phù hợp năng lượng từng cung.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Chọn Dây Chuyền Quà Sinh Nhật Cho Nàng Cung Lửa & Cung Khí Chuẩn Gu Chiêm Tinh
  - `H2`: Nhóm cung Lửa (Bạch Dương, Sư Tử, Nhân Mã) — Rực rỡ và nổi bật
    - `H3`: Năng lượng của sắc vàng Gold 18K và mặt trái tim halo 23mm
    - `H3`: Mẫu gợi ý: Velvet Heart Letter & Twin Charm Duo
  - `H2`: Nhóm cung Khí (Song Tử, Thiên Bình, Bảo Bình) — Tinh tế và khác biệt
    - `H3`: Yêu thích sự thanh lịch, mới lạ của ánh xà cừ và phối nơ nhẹ
    - `H3`: Mẫu gợi ý: Nova Oval Initial & Coquette Letter Edit
  - `H2`: Mẹo kết hợp chữ cái A–Z để nhân đôi dấu ấn cá nhân cho nàng
    - `H3`: Gợi ý chọn màu Gold/Silver theo tính cách từng cung
    - `H3`: Xem tiếp phần 2: Quà sinh nhật cho cung Đất và cung Nước
- **Nguồn tham khảo phù hợp:** Kiến thức tổng hợp chiêm tinh học hiện đại (*Zodiac Style Guides* — Elle `elle.vn`); Bộ sưu tập Kitten Charm (`data/content.json`).

#### Ngày 68 (Tuần 10 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Informational / Commercial — Hoàn thiện cụm 12 cung hoàng đạo cho nhóm Đất & Nước (nhấn mạnh xà cừ tự nhiên cực hợp cung Nước!).
- **Từ khóa chính:** `quà sinh nhật cho nàng cung Đất và cung Nước`
- **Từ khóa phụ:** `quà sinh nhật cho Cự Giải Song Ngư Bọ Cạp`, `chọn dây chuyền hợp Kim Ngưu Xử Nữ Ma Kết`, `mặt xà cừ hợp cung nước không`, `dây chuyền vỏ sò`, `quà tặng theo cung hoàng đạo`
- **Chủ đề & Định hướng viết bài:** Phần 2 của cặp bài chiêm tinh (internal link chéo với Ngày 67!). Cung Nước (Cự Giải, Bọ Cạp, Song Ngư) kết nối tự nhiên với **`Seashell Whisper`** (vỏ sò trai bướm trắng biển cả) và **`Nova Oval Initial`** (ngôi sao & ánh ngọc).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Chọn Dây Chuyền Quà Sinh Nhật Cho Nàng Cung Đất & Cung Nước: Tinh Tế Đúng Năng Lượng
  - `H2`: Nhóm cung Đất (Kim Ngưu, Xử Nữ, Ma Kết) — Chỉn chu, bền đẹp và thanh lịch
    - `H3`: Ưu tiên thiết kế cân đối, dễ dùng hàng ngày và có hộp bảo quản tốt
    - `H3`: Mẫu gợi ý: Nova Oval Initial (360K) & Coquette Letter Edit bản Gold
  - `H2`: Nhóm cung Nước (Cự Giải, Bọ Cạp, Song Ngư) — Mộng mơ và giàu cảm xúc
    - `H3`: Vỏ sò xà cừ tự nhiên ánh ngũ sắc sinh ra dành cho năng lượng biển cả
    - `H3`: Mẫu gợi ý: Seashell Whisper (320K) & Velvet Heart Letter bản Silver
  - `H2`: Gợi ý lời chúc sinh nhật ngắn gọn hợp tâm hồn cung Đất & cung Nước
    - `H3`: Lời chúc thiết thực, tinh tế vs lời chúc giàu cảm xúc
    - `H3`: Lưu ý đặt quà sớm theo tháng sinh từng cung
- **Nguồn tham khảo phù hợp:** Kiến thức tổng hợp chiêm tinh học hiện đại (Elle `elle.vn`); GIA (`gia.edu`) — ý nghĩa văn hóa của xà cừ & biển cả; 5 SKU Kitten Charm (`data/content.json`).

#### Ngày 69 (Tuần 10 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Informational / Commercial — Nữ giới 16–35 tuổi tìm lý do và ý tưởng tự mua quà sinh nhật cho chính mình (*self-gifting*).
- **Từ khóa chính:** `tự thưởng quà sinh nhật cho bản thân nữ`
- **Từ khóa phụ:** `self-gift ideas cho phụ nữ`, `vì sao nên mua trang sức tự thưởng mình`, `quà tặng nhỏ tạo niềm vui tuổi mới`, `dây chuyền chữ cái tên mình`, `yêu chiều bản thân`
- **Chủ đề & Định hướng viết bài:** **Đừng quên tệp khách lớn nhất: chính phụ nữ tự mua tặng mình!** Đánh mạnh cảm xúc chữa lành, tự hào về hành trình 1 năm qua và việc đeo **chữ cái đầu tên của chính mình** mỗi ngày như lời nhắc yêu bản thân.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Tự Thưởng Quà Sinh Nhật Cho Bản Thân: Vì Sao Một Chiếc Dây Chuyền Chữ Cái Lại Đáng Giá?
  - `H2`: Ý nghĩa của thói quen "self-gift" đối với phụ nữ hiện đại
    - `H3`: Ghi nhận những cố gắng của chính mình sau một năm làm việc, học tập
    - `H3`: Không cần chờ ai tặng — tự mình vẫn có thể mở hộp quà sao vàng
  - `H2`: 5 gợi ý tự thưởng tuổi mới nhỏ xinh trong tầm giá 300K–400K
    - `H3`: Dây chuyền chữ cái đầu tên của riêng bạn (5 thiết kế Kitten Charm)
    - `H3`: Kết hợp một buổi trà chiều một mình, hoa tươi hoặc nến thơm
  - `H2`: Cách chọn thiết kế đại diện cho phiên bản bạn muốn trở thành ở tuổi mới
    - `H3`: Dịu dàng, kiêu kỳ hay thanh lịch rạng rỡ?
    - `H3`: Ưu đãi KITTEN10 dành riêng cho các nàng thơ mới
- **Nguồn tham khảo phù hợp:** Vogue (`vogue.com`) / L'Officiel Vietnam (`lofficielvietnam.com`) — xu hướng *Self-Gifting in Women's Jewelry*; Danh mục sản phẩm Kitten Charm (`data/content.json`).

#### Ngày 70 (Tuần 10 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Người yêu tìm quà kỷ niệm 100 ngày, 1 năm yêu nhau ý nghĩa, lãng mạn, dưới 500k.
- **Từ khóa chính:** `quà kỷ niệm 1 năm yêu nhau cho bạn gái dưới 500k`
- **Từ khóa phụ:** `quà anniversary ngọt ngào ý nghĩa`, `kỷ niệm 100 ngày yêu tặng gì`, `dây chuyền trái tim kỷ niệm ngày yêu`, `set quà kèm mã giảm giá`, `mã CHARM50`
- **Chủ đề & Định hướng viết bài:** Mở rộng nhu cầu ngoài sinh nhật sang **dịp kỷ niệm ngày yêu quanh năm** (không phụ thuộc mùa lễ!). Lồng ghép khéo mã `CHARM50` (giảm 50.000đ cho đơn từ 500k khi mua combo 2 món) + mẫu `Velvet Heart Letter`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Kỷ Niệm 1 Năm Yêu Nhau Cho Bạn Gái Dưới 500K: Lãng Mạn & Đậm Dấu Ấn Hai Đứa
  - `H2`: Bí quyết chọn quà anniversary khác biệt so với quà sinh nhật
    - `H3`: Nhấn mạnh yếu tố "kết nối đôi" và hành trình chung
    - `H3`: Lưu giữ lại kỷ niệm lâu dài qua món trang sức đeo gần tim
  - `H2`: Top ý tưởng quà kỷ niệm 100 ngày & 1 năm dưới 500K
    - `H3`: Velvet Heart Letter (380K) — Biểu tượng trái tim halo lấp lánh
    - `H3`: Coquette Letter Edit + bữa tối ấm cúng tự chuẩn bị
    - `H3`: Gợi ý combo 2 dây chuyền (dùng ưu đãi giảm 10% món thứ 2 / mã CHARM50)
  - `H2`: Mẹo tạo khoảnh khắc kỷ niệm đáng nhớ khi trao hộp quà
    - `H3`: Gắn kèm ảnh Polaroid chụp chung và ngày kỷ niệm trên thiệp
    - `H3`: Lưu ý đặt sớm 12–15 ngày trước ngày anniversary
- **Nguồn tham khảo phù hợp:** PNJ Blog (`pnj.com.vn`) — ý nghĩa quà tặng kỷ niệm ngày yêu; Dữ liệu voucher `CHARM50` & SKU Kitten Charm (`data/content.json`).

#### Ngày 71 (Tuần 11 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm quà ngày Phụ nữ Việt Nam 20/10 ý nghĩa, dễ tặng, có hộp đẹp dưới 400k (chuẩn bị index sớm cho đỉnh T10!).
- **Từ khóa chính:** `quà 20/10 cho bạn gái và đồng nghiệp nữ`
- **Từ khóa phụ:** `quà ngày Phụ nữ Việt Nam 20/10 dưới 400k`, `tặng dây chuyền charm ngày 20/10`, `quà 20/10 ý nghĩa tại TP.HCM`, `hộp quà tặng sẵn`, `mua quà 20/10 sớm`
- **Chủ đề & Định hướng viết bài:** **Đón đầu siêu cao điểm Quý 4 (trên Google Trends, `quà tặng sinh nhật bạn gái` đạt đỉnh 100 đúng tuần 11/10 và `vòng tay charm` đạt 76 tuần 11/10)!** Viết bài evergreen cập nhật hàng năm (không khóa cứng năm ở slug URL).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà 20/10 Cho Bạn Gái & Đồng Nghiệp Nữ Dưới 400K: Tinh Tế, Có Sẵn Hộp Quà Đẹp
  - `H2`: Chọn quà 20/10 khác nhau thế nào giữa bạn gái, bạn thân và đồng nghiệp?
    - `H3`: Bạn gái: lãng mạn với trái tim hồng & chữ cái riêng
    - `H3`: Đồng nghiệp/chị em: thanh lịch với xà cừ ánh ngọc trung tính
  - `H2`: Top 5 mẫu dây chuyền charm chữ cái tặng 20/10 được yêu thích nhất
    - `H3`: Velvet Heart Letter (380K) & Coquette Letter Edit (340K)
    - `H3`: Nova Oval Initial (360K), Seashell Whisper (320K) & Twin Charm Duo (350K)
  - `H2`: Mẹo đặt quà 20/10 không lo cháy hàng hay trễ ship nội thành TP.HCM
    - `H3`: Lợi thế đặt sớm từ đầu tháng 10 cho đơn Pre-order
    - `H3`: Tận dụng ưu đãi mua nhiều giảm 10% + freeship Quận 7 đơn từ 500K
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, đỉnh T10 của `quà tặng sinh nhật bạn gái` & `vòng tay charm`); Dot Dot Gem Blog (`dotdotgem.com`) — tham chiếu ý tưởng quà 20/10; Dữ liệu Kitten Charm (`data/content.json`).

#### Ngày 72 (Tuần 11 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial / Transactional — Tìm quà Noel / Giáng sinh lấp lánh, ấm áp, chuẩn vibe tiểu thư trong ngân sách dưới 400k.
- **Từ khóa chính:** `quà Giáng sinh Noel cho bạn gái phong cách tiểu thư`
- **Từ khóa phụ:** `quà noel cho người yêu nữ dưới 400k`, `gợi ý quà giáng sinh lấp lánh`, `hộp quà noel ánh sao vàng`, `tặng dây chuyền đêm giáng sinh`, `quà noel ý nghĩa`
- **Chủ đề & Định hướng viết bài:** **Bài đón sóng tháng 12** (trên Google Trends, `vòng cổ chữ cái` đỉnh 100, `dây chuyền nơ` đỉnh 23, `phong cách tiểu thư` tăng mạnh đúng tháng 12!). Nhấn mạnh biểu tượng **ngôi sao (`Nova Oval Initial`) & hộp quà sao vàng** cực kỳ hợp không khí Giáng sinh!
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Quà Giáng Sinh (Noel) Cho Bạn Gái Phong Cách Tiểu Thư: Lấp Lánh Dưới Ánh Đèn Noel
  - `H2`: Vì sao trang sức ánh vàng & ngôi sao cực kỳ hợp không khí Giáng sinh?
    - `H3`: Hộp quà họa tiết sao vàng mở ra đúng tinh thần mùa lễ hội
    - `H3`: Ánh đá CZ và pha lê hồng bắt sáng lung linh bên cây thông Noel
  - `H2`: Gợi ý 3 mẫu dây chuyền Kitten Charm hoàn hảo nhất làm quà Noel
    - `H3`: Nova Oval Initial (360K) — Tia sao Bắc Đẩu mùa đông
    - `H3`: Velvet Heart Letter (380K) & Coquette Letter Edit (340K)
  - `H2`: Cách đặt quà Giáng sinh kịp đêm 24/12 & ý tưởng thiệp Noel
    - `H3`: Lịch đặt Pre-order an toàn trước ngày 08–10/12
    - `H3`: 10 câu chúc Giáng sinh ngắn ngọt ngào để ghi thiệp
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, đỉnh T12 của `vòng cổ chữ cái` & `dây chuyền nơ`); Bộ sưu tập & hộp quà sao vàng Kitten Charm (`data/content.json`).

#### Ngày 73 (Tuần 11 | Pillar 1 | Quà Tặng Sinh Nhật)
- **Search Intent:** Commercial — Người mua còn phân vân giữa son môi, nước hoa, hoa tươi hay dây chuyền khi chọn quà sinh nhật cho bạn gái/bạn thân.
- **Từ khóa chính:** `nên tặng son môi, nước hoa hay dây chuyền sinh nhật`
- **Từ khóa phụ:** `so sánh quà sinh nhật cho bạn gái`, `vì sao trang sức bền lâu hơn hoa tươi`, `quà tặng không sợ chọn sai size hay màu son`, `chọn quà dễ nhất cho nam`, `so sánh quà tặng nữ`
- **Chủ đề & Định hướng viết bài:** **Bài chuyển đổi cực cao (Objection Handling)!** Rất nhiều người nghĩ đến son/nước hoa đầu tiên rồi băn khoăn *"lỡ mua sai màu son nàng không hợp? lỡ mùi nước hoa nàng không thích?"*. Lập bảng so sánh công tâm 5 tiêu chí (Nguy cơ chọn sai, Độ bền lưu giữ, Tính cá nhân hóa, Tầm giá, Cảm xúc mở hộp) → chứng minh dây chuyền chữ cái A–Z là lựa chọn an toàn và bền lâu nhất.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Nên Tặng Son Môi, Nước Hoa Hay Dây Chuyền Sinh Nhật? Bảng So Sánh Chọn Đúng 100%
  - `H2`: Bảng so sánh 4 món quà sinh nhật nữ phổ biến nhất (tầm giá 300K–500K)
    - `H3`: So sánh độ rủi ro (sai màu son, dị ứng mùi hương, hoa nhanh tàn)
    - `H3`: So sánh giá trị lưu giữ kỷ niệm theo năm tháng
  - `H2`: Khi nào nên chọn son môi, nước hoa hay hoa tươi?
    - `H3`: Trường hợp bạn đã biết chính xác mã màu hoặc chai nước hoa nàng đang dùng
    - `H3`: Kết hợp bó hoa nhỏ + 1 sợi dây chuyền để tạo combo hoàn hảo
  - `H2`: Vì sao dây chuyền chữ cái A–Z lại là lựa chọn "an toàn mà vẫn đắt giá cảm xúc"?
    - `H3`: Không lo sai size (có tăng đơ 40+5cm), không sợ sai tone mỹ phẩm
    - `H3`: Dễ cá nhân hóa bằng chính chữ cái đầu tên nàng
- **Nguồn tham khảo phù hợp:** Tổng hợp tâm lý người tiêu dùng quà tặng (đối chiếu từ blog quà tặng PNJ `pnj.com.vn` & Cara Luna `caraluna.vn`); Thông số dây tăng đơ `40+5cm` Kitten Charm (`data/content.json`).

#### Ngày 74 (Tuần 11 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Local / Commercial — Khách hàng tại TP.HCM tìm danh sách các shop bán dây chuyền chữ cái / phụ kiện coquette uy tín để so sánh và ghé/đặt mua.
- **Từ khóa chính:** `top shop bán dây chuyền chữ cái đẹp ở TP.HCM`
- **Từ khóa phụ:** `mua dây chuyền chữ cái tphcm`, `cửa hàng trang sức tiểu thư sài gòn`, `shop phụ kiện coquette uy tín tphcm`, `địa chỉ bán charm chữ`, `trang sức thiết kế tphcm`
- **Chủ đề & Định hướng viết bài:** **Đánh chiếm vùng địa lý số 1 trên Google Trends: TP.HCM (điểm 100 cho cả `dây chuyền chữ cái` lẫn `dây chuyền charm`)!** Viết bài listicle trung thực, khách quan so sánh đúng 4–5 thương hiệu theo phân khúc giá (Kitten Charm 320–380k coquette A–Z, Drama Queen 450–550k mạ vàng trơn, Cara Luna bạc 925 1.2M+, Gix Jewel chế tác vàng/bạc 1.5M+, Dot Dot Gem vàng nguyên khối 1M–2.1M+). Giúp người đọc chọn đúng tầm tiền và nổi bật vị thế độc tôn của Kitten Charm!
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Top 5 Shop Bán Dây Chuyền Chữ Cái Đẹp Ở TP.HCM (Đủ Phân Khúc Từ 320K – 2 Triệu)
  - `H2`: Bảng so sánh nhanh 5 thương hiệu trang sức chữ cái/charm tại TP.HCM
    - `H3`: So sánh theo chất liệu, phong cách thiết kế và mức giá tham khảo
    - `H3`: Shop nào phù hợp mua quà sinh nhật giá mềm kèm hộp sẵn?
  - `H2`: Đánh giá chi tiết từng thương hiệu
    - `H3`: Kitten Charm (Quận 7) — Chuyên coquette tiểu thư & charm chữ A–Z (320K–380K)
    - `H3`: Drama Queen — Mạ vàng 18K tối giản phong cách coastal (450K–550K)
    - `H3`: Cara Luna, Gix Jewel & Dot Dot Gem — Phân khúc bạc 925 / vàng chế tác (1M–2M+)
  - `H2`: Kinh nghiệm chọn shop mua dây chuyền chữ cái uy tín tại Sài Gòn
    - `H3`: Kiểm tra minh bạch chất liệu, hộp quà tặng kèm và bảo hành
    - `H3`: Lưu ý kiểm tra thời gian có sẵn hay Pre-order trước dịp tặng quà
- **Nguồn tham khảo phù hợp:** Khảo sát thực tế 4 đối thủ ngày 29/12/2026 (`caraluna.vn`, `gixjewel.com`, `dotdotgem.com`, `dramaqueen.vn`); Google Trends Việt Nam (`HCM = 100`); Dữ liệu Kitten Charm (`data/content.json`).

#### Ngày 75 (Tuần 11 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Local / Transactional — Khách hàng sinh sống/làm việc quanh Quận 7 (Phú Mỹ Hưng, Tân Phong, Tân Quy, Sunrise City, Lotte Mart) tìm shop phụ kiện & quà sinh nhật nữ gần nhà.
- **Từ khóa chính:** `shop phụ kiện trang sức nữ đẹp Quận 7`
- **Từ khóa phụ:** `mua quà sinh nhật nữ quận 7`, `cửa hàng dây chuyền charm phú mỹ hưng`, `shop trang sức giao hỏa tốc quận 7`, `freeship quận 7`, `kitten charm quận 7`
- **Chủ đề & Định hướng viết bài:** **Bài Local SEO cốt lõi** thay thế hoàn toàn ngữ cảnh cũ `bánh donut quận 7` đang còn lưu trên GSC! Khẳng định thực thể **`JewelryStore` Kitten Charm — Quận 7, TP.HCM** với hotline `0898575717`, giờ mở cửa, phí ship Q7 `20.000đ`, **freeship Q7 từ 500k** và mã **`FREESHIPQ7`**.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Kitten Charm Quận 7 — Shop Phụ Kiện & Dây Chuyền Charm Tiểu Thư Giao Hỏa Tốc
  - `H2`: Vì sao Kitten Charm được các nàng Quận 7 tin chọn làm quà tặng?
    - `H3`: Thiết kế coquette tiểu thư cá nhân hóa đủ 26 chữ cái A–Z
    - `H3`: Hộp quà sao vàng tặng kèm sẵn, hotline tư vấn tận tình 0898.575.717
  - `H2`: Quyền lợi giao hàng & ưu đãi đặc biệt cho khách khu vực Quận 7
    - `H3`: Phí ship nội thành Quận 7 chỉ 20.000đ — Freeship từ 500.000đ
    - `H3`: Hướng dẫn áp mã FREESHIPQ7 tại bước thanh toán giỏ hàng
  - `H2`: Thông tin liên hệ, giờ hoạt động & lưu ý đặt Pre-order
    - `H3`: Khung giờ hỗ trợ (Thứ 2–6: 09:00–21:30 | Thứ 7–CN: 09:00–22:00)
    - `H3`: Gợi ý kết hợp đặt quà trước 12–15 ngày để nhận đúng dịp sinh nhật
- **Nguồn tham khảo phù hợp:** Thông tin NAP (Name, Address, Phone), `shippingConfig` & `vouchers` chính thức Kitten Charm (`data/content.json`).

#### Ngày 76 (Tuần 11 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Commercial — Người mua phân vân có nên bỏ 1.5–2 triệu mua dây chuyền chữ cái bạc/vàng thật hay chọn dòng mạ vàng thời trang 320k–380k.
- **Từ khóa chính:** `so sánh dây chuyền chữ cái 350k và bạc/vàng 1.5–2 triệu`
- **Từ khóa phụ:** `nên mua dây chuyền mạ vàng hay vàng thật`, `có nên chi 2 triệu mua dây chuyền chữ cái`, `ưu điểm trang sức thời trang cá nhân hóa`, `bảng so sánh giá dây chuyền`, `chọn quà theo ngân sách`
- **Chủ đề & Định hướng viết bài:** **Đánh trực diện vào "khoảng trống giá" của 3 đối thủ lớn** (`Cara Luna` 1.19–1.59M, `Gix Jewel` 1.52–1.9M, `Dot Dot Gem` 1.01–2.11M riêng mặt chữ). Viết công tâm theo đúng mục đích sử dụng (đầu tư tài sản lâu dài vs thời trang thay đổi theo outfit & quà tặng sinh nhật tinh tế).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Nên Mua Dây Chuyền Chữ Cái 350K Hay Chi 1.5–2 Triệu? Phân Tích Đúng Nhu Cầu
  - `H2`: Bảng so sánh thực tế 3 phân khúc dây chuyền chữ cái tại Việt Nam
    - `H3`: Trang sức thời trang mạ vàng 18K (320K–380K — Kitten Charm)
    - `H3`: Bạc 925 / Vàng chế tác theo yêu cầu (1.1M–2.1M+ — Cara Luna, Gix, Dot Dot Gem)
  - `H2`: Ai nên chọn phân khúc 1.5–2 triệu (vàng/bạc thật)?
    - `H3`: Quà đính hôn, kỷ niệm cột mốc lớn hoặc người muốn đeo 24/7 nhiều năm
    - `H3`: Ưu tiên giá trị tích lũy kim loại quý
  - `H2`: Ai nên chọn phân khúc 320K–380K (mạ vàng cá nhân hóa)?
    - `H3`: Muốn thay đổi đa dạng mẫu theo từng outfit (nơ, xà cừ, vỏ sò, tim hồng)
    - `H3`: Tặng sinh nhật bạn thân/bạn gái vẫn sang trọng nhờ hộp quà sao vàng
- **Nguồn tham khảo phù hợp:** Khảo sát giá thực tế 4 đối thủ ngày 29/12/2026 (`caraluna.vn`, `gixjewel.com`, `dotdotgem.com`, `dramaqueen.vn`); Bảng giá Kitten Charm (`data/content.json`).

#### Ngày 77 (Tuần 12 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Commercial / Transactional — Người đang cân nhắc thương hiệu tìm bài review chi tiết, chân thực toàn bộ 5 thiết kế của Kitten Charm.
- **Từ khóa chính:** `review chi tiết 5 mẫu dây chuyền Kitten Charm`
- **Từ khóa phụ:** `đánh giá dây chuyền Coquette Letter Edit`, `review Nova Oval Initial thật`, `xem cận cảnh Velvet Heart Letter`, `có nên mua Kitten Charm`, `review trang sức tiểu thư`
- **Chủ đề & Định hướng viết bài:** **Bài đánh giá BOFU chốt đơn cực mạnh!** Kèm bảng thông số kỹ thuật chuẩn xác của từng SKU (độ dài dây, kích thước mặt mm, chất liệu dây & mặt, giá bán/giá gốc, đánh giá, số review). Có điểm cộng lẫn lưu ý trung thực (Pre-order 10–15 ngày, mặt sau vỏ trai tự nhiên). Internal link về cả 5 `/san-pham/<slug>`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Review Chi Tiết 5 Mẫu Dây Chuyền Kitten Charm: Thông Số, Ảnh Thật & Đánh Giá Công Tâm
  - `H2`: Tổng quan bảng thông số 5 thiết kế hiện có tại Kitten Charm
    - `H3`: So sánh giá (320K–380K), kích thước mặt (18–23mm) và kiểu dây
    - `H3`: Tất cả đều có đủ 2 màu Gold/Silver và 26 chữ cái A–Z
  - `H2`: Đánh giá ưu – nhược điểm chi tiết từng mẫu dây chuyền
    - `H3`: Coquette Letter Edit (340K) & Velvet Heart Letter (380K)
    - `H3`: Nova Oval Initial (360K), Seashell Whisper (320K) & Twin Charm Duo (350K)
  - `H2`: Những điểm cần lưu ý trước khi đặt mua (đánh giá trung thực)
    - `H3`: Thời gian chờ Pre-order 10–15 ngày & đặc điểm xà cừ cắt thủ công
    - `H3`: Tổng kết: có nên mua Kitten Charm không?
- **Nguồn tham khảo phù hợp:** Toàn bộ thông số kỹ thuật, giá, `craftNote`, bảo hành & ảnh thật 5 SKU Kitten Charm (`data/content.json`).

#### Ngày 78 (Tuần 12 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Commercial / Transactional — Khách hàng phân vân giữa **2 mẫu có lượt xem cao nhất trên GA4**: `Coquette Letter Edit` (7 views, 6p24s) và `Velvet Heart Letter` (7 views, 1p20s).
- **Từ khóa chính:** `review Coquette Letter Edit vs Velvet Heart Letter`
- **Từ khóa phụ:** `nên chọn mẫu dây chuyền nơ hay tim hồng`, `so sánh 2 mẫu bán chạy nhất Kitten Charm`, `chọn dây chuyền hợp mặt tròn hay mặt dài`, `coquette letter vs velvet heart`, `nơ hay trái tim`
- **Chủ đề & Định hướng viết bài:** **Ra quyết định trực tiếp từ dữ liệu GA4 thực tế!** Giúp người đang mở 2 tab sản phẩm song song chốt ngay 1 mẫu (hoặc mua cả đôi giảm 10% món thấp nhất!).
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Coquette Letter Edit vs Velvet Heart Letter: Nên Chọn Nơ Mềm Mại Hay Tim Pha Lê Hồng?
  - `H2`: So sánh nhanh thông số & cảm giác khi đeo trên cổ
    - `H3`: Kích thước charm (Nơ 20×13mm vs Tim halo 23mm) & giá bán (340K vs 380K)
    - `H3`: Điểm giống nhau: đồng mạ vàng thật, dây 40+5cm, chữ cái A–Z
  - `H2`: Khi nào nên chọn Coquette Letter Edit (340.000đ)?
    - `H3`: Hợp outfit hàng ngày, cafe trà chiều và nàng thích nơ tối giản
    - `H3`: Nhẹ nhàng cho tệp 16–24 tuổi và phối layer choker ngọc trai
  - `H2`: Khi nào nên chọn Velvet Heart Letter (380.000đ)?
    - `H3`: Hợp tiệc tối, kỷ niệm ngày yêu và món quà "Signature Gift" ấn tượng
    - `H3`: Mẹo săn combo cả 2 mẫu chỉ với ưu đãi giảm 10% cho Coquette Letter Edit
- **Nguồn tham khảo phù hợp:** Dữ liệu hiệu suất trang trên GA4 (`G-P8GQHZB1XP` — top 2 trang SP); Thông số kỹ thuật `kc_1` & `kc_5` Kitten Charm (`data/content.json`).

#### Ngày 79 (Tuần 12 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Commercial / Transactional — Khách hàng yêu thích chất liệu xà cừ đang phân vân giữa `Nova Oval Initial` (360k) và `Seashell Whisper` (320k).
- **Từ khóa chính:** `review Nova Oval Initial vs Seashell Whisper`
- **Từ khóa phụ:** `nên chọn dây chuyền xà cừ oval hay vỏ sò`, `so sánh 2 mẫu xà cừ Kitten Charm`, `charm xà cừ hợp đi biển hay đi làm`, `nova oval vs seashell`, `mặt xà cừ ánh ngọc`
- **Chủ đề & Định hướng viết bài:** Cặp so sánh hoàn thiện bộ đôi xà cừ của Kitten Charm! Phân tích chi tiết **dây bi + mặt oval tia sao (18mm)** vs **dây mì mượt + mặt vỏ sò trai bướm trắng tự nhiên**. Internal link về `/san-pham/nova-oval-initial` và `/san-pham/seashell-whisper`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Nova Oval Initial vs Seashell Whisper: Chọn Dây Chuyền Xà Cừ Nào Hợp Với Nàng?
  - `H2`: Khác biệt rõ nhất về kiểu dây và tạo hình mặt xà cừ
    - `H3`: Nova Oval Initial (360K): Mặt oval 18mm khắc tia sao trên dây bi vàng mảnh
    - `H3`: Seashell Whisper (320K): Vỏ sò trai bướm trắng tự nhiên trên dây mì bóng mượt
  - `H2`: Chọn mẫu theo hoàn cảnh sử dụng thực tế
    - `H3`: Đi làm, mặc sơ mi/blazer thanh lịch → Chọn Nova Oval Initial
    - `H3`: Đi biển, cafe nắng sớm, váy maxi → Chọn Seashell Whisper
  - `H2`: Lưu ý riêng về bảo quản mặt xà cừ trước khi chốt đơn
    - `H3`: Đặc điểm mặt sau cắt thủ công tự nhiên của Seashell Whisper
    - `H3`: Gợi ý chọn màu Gold ấm hay Silver sang cho từng mẫu
- **Nguồn tham khảo phù hợp:** Thông số kỹ thuật & `craftNote` của `kc_2` và `kc_3` Kitten Charm (`data/content.json`).

#### Ngày 80 (Tuần 12 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Local / Transactional — Người mua tại TP.HCM muốn nắm rõ biểu phí ship, thời gian giao hàng, phương thức thanh toán và cách tra cứu đơn online.
- **Từ khóa chính:** `mua quà sinh nhật nữ giao nhanh nội thành TP.HCM`
- **Từ khóa phụ:** `đặt quà sinh nhật nữ giao hỏa tốc sài gòn`, `quy trình đặt hàng giao nhanh Kitten Charm`, `freeship quận 7 đơn 500k`, `kiểm tra đơn hàng online`, `phí ship Kitten Charm`
- **Chủ đề & Định hướng viết bài:** Minh bạch 100% quy trình giao hàng, thanh toán (COD / chuyển khoản VPBank QR / PayPal quốc tế nếu mua tặng từ nước ngoài!), biểu phí ship Quận 7 (20k) vs quận khác (30k) và link thẳng sang `/order-tracking.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Hướng Dẫn Đặt Quà Sinh Nhật Giao Nhanh TP.HCM Tại Kitten Charm (Phí Ship & Thanh Toán)
  - `H2`: Biểu phí vận chuyển & mốc Freeship minh bạch
    - `H3`: Nội thành Quận 7: 20.000đ (Freeship từ 500.000đ hoặc mã FREESHIPQ7)
    - `H3`: Các quận khác TP.HCM & toàn quốc: 30.000đ (Freeship từ 990.000đ)
  - `H2`: Các phương thức thanh toán tiện lợi (hỗ trợ cả khách ở xa/nước ngoài)
    - `H3`: COD nhận hàng thanh toán & chuyển khoản ngân hàng qua mã QR
    - `H3`: Hỗ trợ PayPal cho khách Việt kiều hoặc nước ngoài gửi quà về VN
  - `H2`: Cách kiểm tra trạng thái đơn hàng Pre-order và vận đơn trực tuyến
    - `H3`: Tra cứu 3 giây bằng mã đơn hàng tại trang Theo dõi đơn hàng
    - `H3`: Mẹo nhắn hotline/chat ngay trên web khi cần giao đúng khung giờ sinh nhật
- **Nguồn tham khảo phù hợp:** Cấu hình `shippingConfig`, `paymentConfig` & trang `order-tracking.html` Kitten Charm (`data/content.json`).

#### Ngày 81 (Tuần 12 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Informational — Khách hàng hoặc bạn trẻ thích chụp ảnh khoe phụ kiện/hộp quà mới mua lên Instagram, TikTok, Pinterest.
- **Từ khóa chính:** `cách chụp ảnh khoe dây chuyền đẹp trên Instagram và TikTok`
- **Từ khóa phụ:** `mẹo chụp cận cảnh trang sức bằng điện thoại`, `ánh sáng đẹp chụp charm lấp lánh`, `pose dáng khoe xương quai xanh và dây chuyền`, `flatlay hộp quà`, `chụp ảnh coquette`
- **Chủ đề & Định hướng viết bài:** **Chiến lược kích thích UGC (User-Generated Content)!** Khuyến khích khách hàng sau khi nhận hộp quà sao vàng chụp ảnh đẹp và tag `@kittencake7` trên Instagram/TikTok — đồng thời hướng dẫn mẹo ánh sáng thực tế bằng điện thoại.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: 6 Mẹo Chụp Ảnh Khoe Dây Chuyền & Hộp Quà Đẹp Lung Linh Bằng Điện Thoại
  - `H2`: Bí quyết chọn ánh sáng để đá CZ và xà cừ tự nhiên lên ảnh rực rỡ nhất
    - `H3`: Chụp cạnh cửa sổ lúc 8h–10h sáng hoặc 15h30–17h chiều
    - `H3`: Tránh đánh flash trực tiếp quá gần làm cháy sáng mặt kim loại
  - `H2`: 3 bố cục chụp flatlay hộp quà chuẩn Pinterest/Instagram
    - `H3`: Mở nắp hộp quà sao vàng đặt trên vải satin trắng hoặc sách cổ điển
    - `H3`: Gợi ý tạo hình sợi dây uốn lượn mềm mại khoe rõ chữ cái A–Z
  - `H2`: 3 kiểu pose dáng nhẹ nhàng khoe dây chuyền khi selfie
    - `H3`: Góc nửa người chạm nhẹ mặt charm hoặc vén tóc qua vai
    - `H3`: Mẹo giữ hậu cảnh tối giản để sợi dây chuyền mảnh trở thành tâm điểm
- **Nguồn tham khảo phù hợp:** Hướng dẫn nhiếp ảnh di động cơ bản (tổng hợp thực tiễn); Kênh Instagram/TikTok & Gallery lookbook của Kitten Charm (`data/content.json`).

#### Ngày 82 (Tuần 12 | Pillar 5 | Review & Cẩm Nang Mua)
- **Search Intent:** Transactional — Người chuẩn bị bấm thanh toán muốn biết cách áp dụng **combo giảm 10% món thấp nhất**, mã **`KITTEN10`** hay **`CHARM50`** sao cho tiết kiệm nhất.
- **Từ khóa chính:** `hướng dẫn chọn combo 2 dây chuyền tối ưu ưu đãi`
- **Từ khóa phụ:** `mua 2 charm giảm 10% áp dụng thế nào`, `dùng mã KITTEN10 hay CHARM50 lợi hơn`, `gợi ý cặp dây chuyền phối đẹp nhất`, `freeship 500k/990k`, `mua combo Kitten Charm`
- **Chủ đề & Định hướng viết bài:** **Bài tối ưu hóa giỏ hàng (Cart Conversion & AOV)!** So sánh trực tiếp số tiền tiết kiệm theo từng kịch bản mua 1 món vs 2 món vs 3 món (vd: mua `340k + 380k = 720k`, giảm combo `34k` + Freeship Q7 + áp voucher!). Internal link thẳng tới `/cart.html` và `/products.html`.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Mua 2 Dây Chuyền Kitten Charm Thế Nào Để Lợi Nhất? (So Sánh KITTEN10 vs CHARM50)
  - `H2`: Hiểu rõ quy tắc tự động giảm 10% món thấp nhất khi mua từ 2 sản phẩm
    - `H3`: Ví dụ minh họa đơn 2 sợi (Coquette 340K + Velvet Heart 380K)
    - `H3`: Tự động cộng thêm quyền lợi freeship Quận 7 cho đơn từ 500K
  - `H2`: Nên nhập mã KITTEN10 hay CHARM50 để được giảm sâu nhất?
    - `H3`: Đơn 1 sản phẩm (320K–380K): nên chọn KITTEN10 (giảm 32K–38K)
    - `H3`: Đơn từ 500K: so sánh giữa CHARM50 (-50K) và KITTEN10 (-10%)
  - `H2`: Top 3 cặp dây chuyền đẹp nhất để mua chung hoặc tặng đôi
    - `H3`: Cặp "Nàng thơ ngọt ngào": Coquette Letter Edit + Velvet Heart Letter
    - `H3`: Cặp "Ánh ngọc thanh lịch": Nova Oval Initial + Seashell Whisper
- **Nguồn tham khảo phù hợp:** Cấu hình `vouchers`, `shippingConfig` & logic giỏ hàng thực tế Kitten Charm (`data/content.json`, `cart-page.js`).

#### Ngày 83 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Commercial / Transactional — Tìm kiếm vòng tay/lắc tay charm chữ cái nữ tính, giá mềm để đeo hàng ngày hoặc tặng quà sinh nhật.
- **Từ khóa chính:** `vòng tay charm chữ cái phong cách tiểu thư`
- **Từ khóa phụ:** `vòng tay charm nữ đẹp`, `lắc tay charm chữ cái giá dưới 400k`, `cách chọn vòng tay charm hợp cổ tay`, `xu hướng vòng tay charm 2027`, `vòng kiềng tay Kitten Charm`
- **Chủ đề & Định hướng viết bài:** **Bài đón đầu từ khóa có điểm Google Trends cao thứ 2 toàn bộ nghiên cứu: `vòng tay charm` (TB 27.9, đỉnh 100 cận Valentine & 8/3, đỉnh 81 T11)!** Tạo Topical Authority trước khi danh mục **`Vòng / Kiềng Tay`** (`/products.html?cat=vong-kieng-tay`) chính thức mở bán và mời khách đăng ký nhận tin / xem trước BST.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Vòng Tay Charm Chữ Cái Phong Cách Tiểu Thư: Xu Hướng 2027 & Hé Lộ BST Mới
  - `H2`: Vì sao vòng tay charm luôn nằm trong top từ khóa tìm kiếm mỗi dịp lễ?
    - `H3`: Điểm nhấn nhỏ xinh nơi cổ tay mỗi khi viết, cầm ly cafe hay bắt tay
    - `H3`: Dữ liệu xu hướng: nhu cầu bùng nổ mạnh dịp Valentine, 8/3 và cuối năm
  - `H2`: Cách chọn vòng tay/kiềng tay charm chữ cái hợp dáng cổ tay
    - `H3`: Cổ tay nhỏ mảnh → Ưu tiên dây mảnh có tăng đơ và charm nhỏ gọn
    - `H3`: Kiềng tay ánh vàng sang chảnh vs vòng tay charm chữ mềm mại
  - `H2`: Đón chờ BST Vòng / Kiềng Tay sắp cập bến Kitten Charm
    - `H3`: Đồng điệu hoàn hảo với 5 mẫu dây chuyền charm chữ cái hiện có
    - `H3`: Gợi ý kết hợp ngay dây chuyền chữ cái A–Z trong lúc chờ BST mới
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, `vòng tay charm` TB 27.9, đỉnh 100); Thông tin danh mục `cat_bracelet` sắp ra mắt (`data/content.json`).

#### Ngày 84 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Informational / Commercial — Học cách phối nhiều vòng tay/kiềng tay ánh vàng cùng đồng hồ và dây chuyền mà không bị rối hoặc cấn tay khi làm việc.
- **Từ khóa chính:** `cách phối vòng tay charm và kiềng tay ánh vàng`
- **Từ khóa phụ:** `layer vòng tay với đồng hồ đẹp`, `kiềng tay mạ vàng sang chảnh`, `quy tắc phối lắc tay cho cổ tay nhỏ`, `mix & match charm tay và dây chuyền`, `arm stack styling`
- **Chủ đề & Định hướng viết bài:** Bổ trợ cho cụm **`Vòng / Kiềng Tay`**, học cách *KaT Jewelry / Floralpunk* tạo nội dung *mix & match* giữ chân người đọc và kích thích mua cả bộ đồng điệu.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Phối Vòng Tay Charm & Kiềng Tay Ánh Vàng Sang Chảnh (Không Gây Rối Mắt)
  - `H2`: 3 quy tắc vàng khi xếp tầng vòng tay (Arm Stacking)
    - `H3`: Kết hợp độ dày khác nhau: 1 kiềng tay cứng + 1 dây charm mảnh
    - `H3`: Quy tắc số lẻ (1 hoặc 3 món) để cổ tay nhìn thanh thoát
  - `H2`: Cách phối vòng tay cùng đồng hồ & dây chuyền charm chữ cái
    - `H3`: Đồng bộ tone Gold 18K hoặc tạo điểm nhấn mixed-metal nhẹ nhàng
    - `H3`: Mẹo tránh làm trầy mặt đồng hồ khi đeo chung lắc tay đá
  - `H2`: Cách tự đo chu vi cổ tay để chọn size vòng chuẩn xác
    - `H3`: Công thức cộng thêm 1.5–2cm cho vòng tay lắc mềm thoải mái
    - `H3`: Lưu ý bảo quản vòng tay (vì cổ tay tiếp xúc nước/bàn phím nhiều hơn cổ)
- **Nguồn tham khảo phù hợp:** Who What Wear (`whowhatwear.com`) — *Bracelet Stacking Guide*; PNJ Blog (`pnj.com.vn`) — hướng dẫn đo size lắc tay; Danh mục `Vòng / Kiềng Tay` Kitten Charm (`data/content.json`).

#### Ngày 85 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Commercial / Transactional — Tìm kiếm mẫu khuyên tai ngọc trai thanh lịch, trẻ trung chuẩn tiểu thư (không bị đứng tuổi).
- **Từ khóa chính:** `khuyên tai ngọc trai phong cách tiểu thư`
- **Từ khóa phụ:** `bông tai ngọc trai đi tiệc đẹp`, `chọn khuyên tai ngọc trai theo khuôn mặt`, `khuyên tai ngọc trai hiện đại không bị già`, `phối với dây chuyền`, `khuyên tai Kitten Charm`
- **Chủ đề & Định hướng viết bài:** Đón đầu từ khóa **`khuyên tai ngọc trai`** (đã bắt đầu có điểm 8 cuối T12/2026 trên Google Trends) cho danh mục **`Khuyên Tai`** (`/products.html?cat=khuyen-tai`) sắp ra mắt. Nhấn mạnh kết hợp ngọc trai + ánh vàng/nơ đá để trẻ hóa tối đa!
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Khuyên Tai Ngọc Trai Phong Cách Tiểu Thư: Cách Chọn Mẫu Trẻ Trung, Không Bị Già
  - `H2`: Vì sao ngọc trai phối hiện đại lại trở thành item yêu thích của Gen Z?
    - `H3`: Từ nét cổ điển thập niên cũ đến vẻ kiêu kỳ Coquette & Old Money
    - `H3`: Kết hợp ngọc trai nhỏ (mini pearl) với nơ vàng và đá pha lê
  - `H2`: 3 kiểu khuyên tai ngọc trai dễ đeo nhất cho nữ 16–35
    - `H3`: Khuyên nụ ngọc trai tối giản (đi học, đi làm mỗi ngày)
    - `H3`: Khuyên dáng thả phối nơ đá (đi tiệc, chụp ảnh sinh nhật)
  - `H2`: Đón chờ BST Khuyên Tai & gợi ý phối cùng dây chuyền xà cừ Kitten Charm
    - `H3`: Ghép khuyên tai ngọc trai cùng Nova Oval Initial & Seashell Whisper
    - `H3`: Liên hệ fanpage/Zalo để nhận thông báo sớm nhất ngày mở bán
- **Nguồn tham khảo phù hợp:** Google Trends Việt Nam (`trends.google.com`, `khuyên tai ngọc trai`); ELLE Việt Nam (`elle.vn`) — xu hướng trang sức ngọc trai hiện đại; Danh mục `cat_earrings` Kitten Charm (`data/content.json`).

#### Ngày 86 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Commercial / Transactional — Tìm kiếm khuyên tai nơ đính đá / pha lê hồng bắt sáng đúng phong cách Coquette tiểu thư.
- **Từ khóa chính:** `khuyên tai nơ đá và pha lê bắt sáng`
- **Từ khóa phụ:** `bông tai nơ coquette dễ thương`, `khuyên tai đính đá hồng tiểu thư`, `mẹo đeo khuyên tai nơ đi tiệc tối`, `cách vệ sinh khuyên tai đá`, `khuyên tai coquette`
- **Chủ đề & Định hướng viết bài:** Tạo cặp đôi hoàn hảo với bài Ngày 13 (`dây chuyền nơ coquette`)! Đánh trúng nhu cầu đồng bộ phụ kiện của tệp khách thích **`Coquette Letter Edit`** và chuẩn bị lực đẩy SEO cho danh mục `Khuyên Tai` sắp ra mắt.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Khuyên Tai Nơ Đá & Pha Lê Bắt Sáng: Điểm Nhấn Coquette Khiến Gương Mặt Rạng Rỡ
  - `H2`: Sức hút ánh sáng của khuyên tai nơ đá trong các buổi tiệc tối
    - `H3`: Hiệu ứng viền sáng ngay gần khóe mắt và gò má
    - `H3`: Phối màu đá hồng phấn + kim loại ánh vàng tôn làn da sáng
  - `H2`: Cách đeo khuyên tai nơ cùng kiểu tóc để không bị rối hoặc che mất mẫu
    - `H3`: Tóc búi thấp, buộc nửa đầu thắt ruy băng hoặc uốn sóng vén tai
    - `H3`: Cân bằng với dây chuyền Coquette Letter Edit khi diện cùng lúc
  - `H2`: Lưu ý vệ sinh chốt khuyên tai và bảo quản đá pha lê luôn sáng
    - `H3`: Làm sạch phần chuôi tai bằng khăn ẩm mềm/cồn y tế dịu (tránh chạm đá)
    - `H3`: Đón chờ BST Khuyên Tai nơ & pha lê sắp cập bến Kitten Charm
- **Nguồn tham khảo phù hợp:** Harper's Bazaar Việt Nam (`bazaarvietnam.vn`) — xu hướng *Bow Earrings*; Mô tả danh mục `cat_earrings` & `Coquette Letter Edit` (`data/content.json`).

#### Ngày 87 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Informational / Commercial — Người mua tìm cách chọn dáng khuyên tai phù hợp với khuôn mặt tròn, dài, vuông hay trái xoan.
- **Từ khóa chính:** `chọn khuyên tai theo dáng khuôn mặt tròn dài vuông`
- **Từ khóa phụ:** `mặt tròn nên đeo khuyên tai dáng nào`, `mặt trái xoan hợp bông tai gì`, `cách tôn đường viền hàm bằng khuyên tai`, `cẩm nang chọn hoa tai`, `khuyên tai tôn dáng mặt`
- **Chủ đề & Định hướng viết bài:** **Bài cẩm nang evergreen có lượng tìm kiếm cực rộng**, kéo traffic tự nhiên lâu dài cho chuyên mục `Khuyên Tai` sắp mở bán. Đưa quy tắc tương phản hình học ngắn gọn, dễ nhớ cho 4 dáng mặt phổ biến của phụ nữ Việt Nam.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cẩm Nang Chọn Khuyên Tai Theo Dáng Khuôn Mặt (Tròn, Dài, Vuông, Trái Xoan)
  - `H2`: Quy tắc tương phản hình học giúp khuôn mặt cân đối tức thì
    - `H3`: Cách xác định nhanh dáng mặt của bạn trước gương trong 1 phút
    - `H3`: Vì sao chọn khuyên tai ngược dáng mặt lại giúp gương mặt thanh thoát?
  - `H2`: Gợi ý dáng khuyên tai lý tưởng cho từng khuôn mặt
    - `H3`: Mặt tròn → Khuyên dáng thả dài mảnh để kéo thon gương mặt
    - `H3`: Mặt dài & gầy → Khuyên nụ ngọc trai hoặc nơ tròn tạo độ đầy đặn
    - `H3`: Mặt vuông & mặt trái xoan → Khuyên cong mềm mại hoặc tùy biến đa dạng
  - `H2`: Kết hợp khuyên tai cùng dây chuyền chữ cái để tổng thể cân xứng
    - `H3`: Khuyên tai nổi bật → Chọn dây chuyền mảnh tối giản (Nova / Seashell)
    - `H3`: Khuyên tai nụ nhỏ → Thoải mái diện dây chuyền statement (Velvet Heart)
- **Nguồn tham khảo phù hợp:** Vogue (`vogue.com`) & ELLE Việt Nam (`elle.vn`) — *Earrings for Every Face Shape*; Danh mục `cat_earrings` Kitten Charm (`data/content.json`).

#### Ngày 88 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Informational / Commercial — Khách hàng nữ trẻ tìm hiểu về chất liệu khuyên rốn thép y tế mạ vàng (có an toàn, có kích ứng không) trước khi mua.
- **Từ khóa chính:** `khuyên rốn thép y tế mạ vàng có an toàn không`
- **Từ khóa phụ:** `khuyên rốn thép y tế 316L là gì`, `khuyên rốn đính đá hồng tiểu thư`, `cách chọn khuyên rốn không bị kích ứng`, `phối đồ mùa hè khoe khuyên rốn`, `khuyên rốn Kitten Charm`
- **Chủ đề & Định hướng viết bài:** **Đón đầu danh mục độc đáo `Khuyên Rốn` (`/products.html?cat=khuyen-ron`) sắp ra mắt của Kitten Charm!** Viết chuẩn E-E-A-T an toàn sức khỏe: phân biệt rõ **lỗ xỏ mới lành (cần theo chỉ dẫn thợ xỏ/bác sĩ)** vs **lỗ xỏ đã lành hoàn toàn (đeo khuyên rốn thép y tế mạ vàng đính đá hồng thời trang)**.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Khuyên Rốn Thép Y Tế Mạ Vàng Có An Toàn Không? Lưu Ý Cần Biết Trước Khi Đeo
  - `H2`: Hiểu đúng về thép y tế (Surgical Steel) trong trang sức xỏ khuyên
    - `H3`: Độ trơ bề mặt và lý do thường được chọn cho khuyên rốn thời trang
    - `H3`: Điểm khác biệt giữa thanh thép y tế mạ vàng và hợp kim trôi nổi
  - `H2`: Khi nào nên đeo khuyên rốn mạ vàng đính đá hồng & trái tim?
    - `H3`: Quan trọng: chỉ thay khuyên thời trang khi lỗ xỏ đã lành hoàn toàn
    - `H3`: Dấu hiệu nên tháo khuyên và kiểm tra với chuyên viên xỏ khuyên/y tế
  - `H2`: Cách phối đồ mùa hè & du lịch cùng khuyên rốn charm tiểu thư
    - `H3`: Áo croptop, chân váy cạp trễ & phối đồng điệu dây chuyền Seashell Whisper
    - `H3`: Đón chờ BST Khuyên Rốn mạ vàng đính đá hồng tại Kitten Charm
- **Nguồn tham khảo phù hợp:** Hiệp hội Thợ Xỏ Khuyên Chuyên Nghiệp (*Association of Professional Piercers* — `safepiercing.org`) về tiêu chuẩn chất liệu; Danh mục `cat_belly` Kitten Charm (`data/content.json`).

#### Ngày 89 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Informational / Commercial — Tìm hướng dẫn phối đồng bộ cả bộ phụ kiện (dây chuyền + khuyên tai + vòng tay) cho dịp quan trọng mà không bị rườm rà.
- **Từ khóa chính:** `cách phối full set phụ kiện tiểu thư từ đầu đến chân`
- **Từ khóa phụ:** `combo dây chuyền khuyên tai vòng tay tiểu thư`, `quy tắc 3 điểm nhấn trang sức`, `phối phụ kiện đi tiệc không rối mắt`, `mua full set coquette`, `phối bộ trang sức`
- **Chủ đề & Định hướng viết bài:** **Bài nối kết cả 4 danh mục website (`Dây Chuyền Charm` + `Khuyên Tai` + `Vòng/Kiềng Tay` + `Khuyên Rốn`)!** Áp dụng quy tắc **3 điểm nhấn (Three-Point Rule)** để khách hàng tự tin mua combo nhiều món từ Kitten Charm.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cách Phối Full Set Phụ Kiện Tiểu Thư Từ Đầu Đến Chân: Sang Chảnh Mà Không Rối Mắt
  - `H2`: Quy tắc "3 điểm nhấn" của stylist khi diện full set trang sức
    - `H3`: Kết nối đồng nhất 1 motif chủ đạo (nơ / xà cừ / trái tim) hoặc 1 tông màu
    - `H3`: Để ít nhất 1 vùng nghỉ (nếu đeo khuyên tai nổi, giảm bớt lớp layering cổ)
  - `H2`: Gợi ý 3 bản phối full set chuẩn khí chất Kitten Charm
    - `H3`: Set "Coquette Sweetie": Dây chuyền nơ + khuyên tai ngọc trai + kẹp ruy băng
    - `H3`: Set "It-Girl Luxury": Nova Oval Initial + kiềng tay ánh vàng + khuyên nụ đá
    - `H3`: Set "Summer Glow": Seashell Whisper + vòng tay mảnh + khuyên rốn đá hồng
  - `H2`: Lợi ích khi chọn combo đồng bộ tại một thương hiệu duy nhất
    - `H3`: Đồng đều sắc vàng 18K/bạc và hộp quà tặng đồng bộ
    - `H3`: Tận hưởng ưu đãi tự động giảm 10% khi mua từ 2 thiết kế trở lên
- **Nguồn tham khảo phù hợp:** ELLE Việt Nam (`elle.vn`) — quy tắc stylist khi phối bộ trang sức; Toàn bộ 4 danh mục sản phẩm Kitten Charm (`data/content.json`).

#### Ngày 90 (Tuần 13 | Pillar 6 | Xu Hướng & BST Mới)
- **Search Intent:** Commercial / Transactional — Người dùng muốn xem tổng quan toàn bộ cẩm nang chọn dây chuyền chữ cái, quà tặng sinh nhật, chính sách và ưu đãi tại Kitten Charm trên một trang duy nhất.
- **Từ khóa chính:** `cẩm nang toàn tập về quà tặng và trang sức Kitten Charm`
- **Từ khóa phụ:** `tổng hợp hướng dẫn chọn dây chuyền chữ cái`, `checklist quà sinh nhật nàng thơ`, `câu hỏi thường gặp Kitten Charm`, `lộ trình BST mới 2027`, `mua sắm Kitten Charm`
- **Chủ đề & Định hướng viết bài:** **MEGA HUB KẾT THÚC CHU KỲ 90 NGÀY!** Hoạt động như một *bản đồ điều hướng trung tâm* (giống Wiki/Directory nội bộ), phân phối Internal Link đều đặn tới 6 Pillar lớn nhất, toàn bộ 5 SKU, trang giỏ hàng và FAQ tổng hợp — giúp Googlebot cào sâu (crawl depth tối thiểu) và tăng chuyển đổi cho toàn site.
- **Cấu trúc H1 – H2 – H3:**
  - `H1`: Cẩm Nang Toàn Tập Kitten Charm 2027: Chọn Dây Chuyền Chữ Cái, Quà Sinh Nhật & Phong Cách Tiểu Thư
  - `H2`: Bước 1 — Chọn mẫu dây chuyền chữ cái A–Z đúng gu & đúng tone da
    - `H3`: Link nhanh về 5 thiết kế chủ lực (320K–380K) & bài so sánh Gold/Silver
    - `H3`: Tra cứu ý nghĩa 26 chữ cái A–Z & bảng đo độ dài dây 40+5cm
  - `H2`: Bước 2 — Cẩm nang chọn quà sinh nhật & dịp lễ không bao giờ trượt
    - `H3`: Danh mục bài chọn quà theo ngân sách, độ tuổi 16–35 và lời chúc viết thiệp
    - `H3`: Mốc đặt Pre-order 10–15 ngày & quy trình giao nhanh TP.HCM/Quận 7
  - `H2`: Bước 3 — Bí quyết phối đồ Coquette & bảo quản trang sức bền đẹp
    - `H3`: Tổng hợp bài phối layer, chọn cổ áo và chăm sóc mạ vàng 18K / xà cừ thật
    - `H3`: Chính sách đổi trả 7 ngày, đổi mới 3 tháng, bảo hành 6 tháng & lộ trình BST mới
  - `H2`: Bảng câu hỏi thường gặp (FAQ tổng hợp) tại Kitten Charm
    - `H3`: Cách săn ưu đãi mua 2 giảm 10%, mã KITTEN10, CHARM50 và FREESHIPQ7
    - `H3`: Kênh liên hệ tư vấn chọn chữ cái nhanh nhất (Hotline/Zalo/Chat/Instagram)
- **Nguồn tham khảo phù hợp:** Toàn bộ tài nguyên sản phẩm, chính sách, ưu đãi Kitten Charm (`data/content.json`) và liên kết nội bộ tới 89 bài viết đã xuất bản từ Ngày 1 đến Ngày 89.

---

## PHỤ LỤC — Tài Liệu CSV Đồng Bộ Cho Excel / Google Sheets

Đi kèm tài liệu Markdown này là 2 file CSV chuẩn **UTF-8 (có BOM)** để mở trực tiếp trong Microsoft Excel hoặc tải lên Google Sheets mà không lỗi tiếng Việt:
- **`docs/SEO_KEYWORD_MASTER.csv`** — Bảng Master 90 từ khóa chính + bộ từ khóa phụ + Search Intent + Tín hiệu Trends + Độ cạnh tranh + Trang đích.
- **`docs/SEO_90DAY_CONTENT_CALENDAR.csv`** — Lịch xuất bản chi tiết 90 ngày (Ngày 1 → Ngày 90) gồm đầy đủ `Ngày`, `Tuần`, `Tháng`, `Trụ Cột`, `Danh Mục Blog`, `Search Intent`, `Từ Khóa Chính`, `Từ Khóa Phụ`, `Tiêu Đề H1`, `Chủ Đề & Định Hướng`, `Cấu Trúc H2-H3`, `Nguồn Tham Khảo`.
