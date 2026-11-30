---
name: edusgpt-anime-themes
description: Tạo trọn một chủ đề giao diện anime EdusGPT từ yêu cầu ngắn, gồm màu sáng/tối, icon, ảnh bài học, mascot GIF, VFX Sakuga và kiểm thử.
---

# Tạo theme anime cho EdusGPT

Khi được giao thêm theme, hãy chạy quy trình này từ brief đến kiểm thử trong một lượt. Một brief đủ dùng là “Thêm theme Blue Lock màu xanh cobalt, mascot Isagi Yoichi, hiệu ứng đường chạy chiến thuật”. Tự chọn tên, chi tiết minh họa và màu phụ từ brief. Giao diện là bối cảnh học tập, đồng thời giữ bản sắc của bộ anime.

## 1. Chốt brief

- Chọn ID chữ thường kiểu kebab-case, tên và mô tả VI/EN, một nhân vật hoặc biểu tượng, một màu chủ đạo và hai họa tiết hợp với học tập.
- Chọn bốn màu cho icon theo thứ tự bóng đậm, màu trung gian, vùng sáng, màu phụ. Chọn màu nền/thẻ/chữ riêng cho sáng và tối. Theo quy ước palette của repo, dành họ màu tím cho Jujutsu Kaisen · Màn Chú.
- Đưa giáo cụ vào thiết kế nhân vật, chẳng hạn sổ chiến thuật, kính lúp hoặc bảng ghi chú. Dùng minh họa tạo mới, với hình dáng nhận ra được ở kích thước nhỏ. Dùng chữ thật trong React hoặc khi vẽ bảng giảng bằng mã để kiểm soát dấu tiếng Việt và công thức.
- Chọn một chuyển động click dễ nhận ra và một cách trang trí thanh tải cùng chủ đề. Dành VFX cho khoảnh khắc có tương tác hoặc thay đổi trạng thái.

## 2. Tạo ảnh bằng ImageGen

Có thể tạo song song ảnh atlas trong suốt và ảnh bài mẫu. Gọi ImageGen với `transparent_background: true` cho atlas. Dùng nền đục cho bài mẫu. Lưu các ảnh nguồn ngoài cây `public/`.

### Prompt atlas 3 × 3

> Create one transparent square 3 by 3 sprite atlas for an anime-inspired Vietnamese study app. Nine equal cells, aligned with the image center grid. Each complete silhouette is centered and occupies at most 72% of its cell width and height. Leave wide fully transparent gutters and transparent outer edges. No text, letters, borders, backgrounds, cell separators, or watermarks. Cohesive expressive hand-painted chibi artwork, clean silhouettes, [PALETTE]. Top row, left to right: full-body [CHARACTER] holding [STUDY PROP], [TOP ORNAMENT], [BOTTOM ORNAMENT]. Middle row: EdusGPT play-triangle crest inspired by [MOTIF], lesson-player board with play triangle, lesson-creation notebook with pen. Bottom row: library books, quiz checklist, two overlapping flashcards. Keep all nine items distinct and readable at 24 pixels. Only the first cell contains the chibi character.

Dùng góc trái hàng đầu làm mascot. Hai ô còn lại của hàng đó dùng cho họa tiết viền trang. Sáu icon cuối cần giữ chức năng nhìn ra được ở kích thước 24 px. Soi nhanh atlas để bắt vật thể lấn đường chia ô, nền giả trong suốt, icon trùng nghĩa hoặc nhân vật bị cắt.

### Prompt hai ảnh bài mẫu

> Two equal-height 3:2 anime illustration panels side by side, split exactly at the center, no visible divider or border, no text. [CHARACTER], [LOCATION], [PALETTE]. Left: the character pushes a small wheeled cart to learn Newton's second law. Emphasize the hand, cart and motion, all fully inside the panel. Right: the character studies two rows of dot-pattern flashcards to learn overfitting. Use dots and graphs without readable letters. Keep the primary objects away from each edge. Both scenes are active, classroom-friendly, and in the same visual world.

Có thể tạo một bảng 2 × 2 cho hai theme. Theme thứ nhất ở hàng trên, theme thứ hai ở hàng dưới, cặp xe đẩy/thẻ chấm luôn ở cột trái/phải. Dùng `coverRows: 2` và `coverRow: 0` hoặc `1` trong brief render. Từng ảnh đầu ra có 720 × 480 và giữ được vật thể chính khi thu nhỏ.

## 3. Render một lần cho tất cả tài nguyên

Chạy từ thư mục app `EdusGPT-main/`. Cần Python 3.10 trở lên và Pillow trong môi trường dùng cho công cụ tạo ảnh. Đây là công cụ lúc phát triển, Node.js và backend dùng dependency hiện tại.

```bash
python -m pip install "Pillow>=10.1"
python scripts/themes/build_assets.py /absolute/path/to/theme-brief.json
```

Mẫu JSON cho một theme. Đường dẫn ảnh tương đối được tính từ thư mục chứa JSON.

```json
{
  "id": "blue-lock",
  "atlas": "blue-lock-atlas.png",
  "covers": "blue-lock-covers.png",
  "coverRows": 1,
  "coverRow": 0,
  "iconColors": ["#142d61", "#3565be", "#e4efff", "#99c2ff"],
  "boardColors": {
    "room": "#d8e8ff",
    "floor": "#bacff1",
    "paper": "#f5f9ff",
    "ink": "#172d61",
    "accent": "#3867b8"
  }
}
```

Script ghi vào bốn thư mục theo ID. Sáu icon chính lấy từ atlas, các icon còn lại lấy silhouette đã có của EdusGPT rồi đổi bảng màu và giữ alpha. Icon báo lỗi và thành công vẫn có sắc thái nhận biết và hình riêng.

| Đường dẫn | Đầu ra |
|---|---|
| `public/illustrated-icons/themes/<id>/` | `brand.webp`, `player.webp`, `create.webp`, `library.webp`, `quiz.webp`, `flashcards.webp` và toàn bộ icon/glyph gốc theo palette |
| `public/samples/themes/<id>/` | `push-cart.webp`, `pattern-cards.webp` |
| `public/themes/` | `<id>-top.webp`, `<id>-bottom.webp` |
| `public/mascot/<id>/` | `poster.webp`, `teaching.webp`, `teaching.gif` 10 giây, `idle.gif`, `walk.gif`, `sleep.gif`, `working.gif`, `celebrate.gif`, `error.gif` |

Giữ poster rõ nét. Thanh tải nên để mascot và thanh Sakuga hiển thị riêng, với một giá trị phần trăm đáng tin theo luồng hiện có. GIF landing có nhịp giới thiệu xe, hiện lực, chuyển động xe, rồi hiện `F = m × a`.

Kiểm tra cả nhân vật dáng ngang như Pochita ở khung giảng bài và GIF đi bộ. Script giữ tỉ lệ trong khung giới hạn cả chiều rộng lẫn chiều cao, đồng thời đặt chân mascot theo mặt sàn để chừa chỗ cho công thức.

## 4. Nối theme vào frontend

Có thể dùng `blue-lock` làm mẫu cấu trúc sau khi theme này có mặt. Các tệp cần ghép cùng một lượt:

1. `src/lib/theme.ts` — thêm ID vào nhóm phù hợp, ví dụ `SPOTLIGHT_APPEARANCES`. Nhóm tự sinh danh sách xem trước. Dùng ID ổn định để giữ lựa chọn trong localStorage. Năm theme nổi bật mặc định nằm trong `FEATURED_APPEARANCES`. Nút ngẫu nhiên hiện dành cho Demon Slayer/Jujutsu Kaisen.
2. `src/components/site/ThemeToggle.tsx` — thêm tên và `<id>Hint` ở cả VI và EN. `src/components/site/ThemePicker.tsx` dùng danh sách theo nhóm, thêm cấu hình ở đây khi tạo một nhóm mới.
3. `src/app/HomeClient.tsx` — thêm hai dòng hero `<id>` và `<id>Accent` cho mỗi ngôn ngữ. Với ID có dấu gạch ngang, dùng khóa chuỗi. `src/lib/appearance-artwork.ts` — khai báo 720 × 480 cho ảnh mẫu mới.
4. `src/app/appearance.css` — thêm block sáng cho `:root[data-appearance="<id>"]` và `[data-theme-preview="<id>"]`, rồi block tối với cùng các selector của theme cạnh đó. Điền token chữ, nền, viền, accent, màu VFX và hai URL WebP góc. Kiểm tra khi gallery đang tối mà xem theme sáng, và chiều ngược lại.
5. `src/components/motion/theme-effects.ts` — thêm recipe cho ID với API có sẵn từ Sakuga. Xem kiểu `SakugaFx` và các recipe đang dùng trong tệp này, rồi đối chiếu chữ ký với `public/sakuga-vfx/core.js`. Gọi ít primitive, ưu tiên vòng nhỏ, nét và hạt. Giữ cường độ thấp. Recipe chạy trong đường điều phối đang dùng chung cho UI, bao gồm toggle ngôn ngữ.
6. `src/app/study-interface.css` — thêm block cho ID, cấu hình `--sk-progress-head`, `--sk-progress-pattern`, `--sk-progress-lift` hoặc `--sk-progress-turn` theo thuộc tính có thực của các theme gần đó. Tái dùng `SakugaProgress` và module `public/sakuga-vfx/progress.js`. Phần trăm, ARIA và reduced motion đi qua component hiện có. Giữ một thanh tải ở mỗi trạng thái tải.

Dựa trên source Sakuga được đưa vào EdusGPT (core và progress). Đổi chuyển động, hình và nhịp để thể hiện theme, thay vì gắn cùng một animation cho tất cả. Ví dụ, Blue Lock có nét ngắm sân ngắn và đầu thanh tải dạng mũi tên. Giữ vùng đọc, khu vực nhập liệu và nội dung bài học đủ tĩnh.

### Chọn VFX và kiểm tra điểm kích hoạt

| Vị trí | Dạng chuyển động | Cách gọi |
|---|---|---|
| Click hoặc Enter trên hành động chính, hamburger, đổi ngôn ngữ | 1–3 nét ngắn hoặc hạt quanh điểm kích hoạt, tắt trong khoảng 180–320 ms | Thêm recipe vào `theme-effects.ts`; dùng `StudyMotion` và `data-study-action` hiện có |
| Công tắc Sáng/Tối ở header, drawer và Cài đặt | Huy hiệu mặt trời/trăng, vệt sáng chạy theo chiều gạt và ba tia chốt | Dùng `ThemeSwitch` và `theme-switch.css` |
| Chọn theme trong dialog | Hạt hoặc nét gọn trong vùng dialog | Dùng `playThemeEffect` hiện có vì nó chọn canvas đúng lớp |
| Tải bài học | Mây nhỏ kéo vệt tốc độ lúc mở, vệt sáng và vòng chốt ở 100% | Dùng `SakugaProgress` với `finishMs` từ `LessonLoadingModal` và CSS variables của theme |
| Khu vực đang đọc hoặc nhập | Phản hồi focus/hover nhẹ | Dùng trạng thái CSS hiện có |

Ví dụ, thêm nét sân và dấu ngắm lệch tâm của Blue Lock:

```ts
"blue-lock"(fx, x, y) {
  fx.lines(x - 7, y + 2, { n: 2, dir: -.47, len: 15, spread: 3, life: .24 });
  fx.ticks(x + 5, y - 3, { n: 3, r: 6, len: 4, life: .26 });
},
```

`life` tính bằng giây. `len`, `r`, `rx` và `ry` dùng kích thước trên canvas. Có thể dùng `ring` cho vòng, `kira` cho tia sao, `shards` cho vài mảnh, `lines` cho nét chạy và `ticks` cho dấu ngắm. Khi thử nhiều theme, so hình và nhịp ở cùng điểm click. Hạn chế tốc độ, số hạt và độ phủ để nút luôn đọc được. Xem [source Sakuga VFX](https://github.com/finktheartist/sakuga-vfx).

### Nhịp tải Sakuga khoảng 1,5 giây

- `src/components/player/LessonLoadingModal.tsx` bật nhịp cho hộp thoại mở bài bằng prop `finishMs`. Giữ một thanh tiến độ trong hộp thoại và dùng mascot như phần hiển thị trạng thái.
- Bắt đầu tải ngay. Với bài sẵn sàng nhanh, phần thời gian còn lại của nhịp 1.500 ms dành cho vệt sáng và dấu chốt. Với bài thực sự cần chờ lâu hơn, chạy nhịp chốt 320 ms sau khi tải xong. Tính từ lúc mở hộp thoại và hủy timer khi đóng hoặc đổi bài.
- Cập nhật phần trăm, chiều rộng và `aria-valuenow` từ tiến độ qua component hiện có. Giữ CSS vệt sáng tách khỏi giá trị thanh. Khi bật reduced motion, bỏ chuyển động và phần chờ trình diễn. Khi JavaScript Sakuga chưa khởi tạo, dùng `<progress>` có cùng nhãn và giá trị trong light DOM.
- `public/sakuga-vfx/progress.js` dựng nhịp tích lực, vệt lướt và vòng chốt theo mẫu Sakuga gốc. Mỗi theme anime có cel riêng ở `public/sakuga-vfx/art/<id>.webp`. Dựng hai chuỗi `skill-flight-<id>` và `skill-impact-<id>` trong `public/sakuga-vfx/theme-choreography.css`, với các tư thế, quỹ đạo và cú chốt theo bộ phim. `study-interface.css` giữ palette và thời lượng. Ba theme Classic, Toán và Khoa học dùng glint CSS và cường độ nhẹ. Canh vệt và dấu chốt trong khoảng trống quanh track để nhãn phần trăm luôn đọc được.
- Nạp `theme-choreography.css` trong head và shadow root của progress. `SakugaProgress` chuyển `data-appearance` từ provider tới host. Công tắc đọc theme ở root và phản chiếu chuỗi theo hướng gạt.
- Khi sửa nhịp, thử tải nhanh, tải chậm, hủy giữa chừng, tải module Sakuga muộn và bật reduced motion. Luồng Studio vẫn dùng thanh tiến độ chung với hiệu ứng ngắn khi phần trăm thay đổi.

### Công tắc Sáng/Tối phiên bản anime

1. Trong `src/components/site/ThemeSwitch.tsx`, thêm ID theme vào `SWITCH_ART`. Dùng bộ có sẵn phù hợp với chủ đề hoặc tạo một bộ mới. Ví dụ, Bocchi dùng huy hiệu miếng gảy đàn `stage`, Kaiju dùng máy quét `lab`, Chainsaw Man dùng bánh răng `workshop` và Demon Slayer Thủy dùng sóng `tides`. Classic, Toán và Khoa học có cặp icon nguyên bản. Icon gốc là lớp dự phòng khi ảnh mới tải lỗi.
2. Nếu tạo bộ riêng, dùng ImageGen với nền trong suốt. Prompt mẫu: “Two small hand-painted anime enamel UI badges, side by side in equal cells, widely spaced on transparent background. Left is a recognizable sun disc with rays. Right is a recognizable crescent moon. Both use [họa tiết], bold compact outlines and fully contained silhouettes at 22 px. No words or backgrounds.” Cắt theo alpha, giữ lề vài pixel trong ô vuông, xuất WebP 72 × 72 tại `public/illustrated-icons/mode-switch/<bộ>-day.webp` và `<bộ>-night.webp`. Cặp ảnh giữ cùng một phong cách khi lật mặt.
3. Trong `src/app/theme-switch.css`, chọn họa tiết nền bằng `--switch-scenery`. Màu đường ray, vệt sáng và tia lấy từ `--theme-surface`, `--theme-glint`, `--fx-accent` và `--fx-shape`. Cú gạt đọc cel của chính theme, chạy vệt theo chiều gạt và chốt vòng xung cùng ba tia. Dùng `--skill-switch-time` để đồng bộ vệt, nút trượt và pha chốt. Ba theme học tập dùng cặp icon nguyên bản. Giữ huy hiệu trong cùng node để chuyển opacity và lưu hướng đích trên lớp hiệu ứng, theo nhịp dash → impact → glint của [Sakuga Toggle](https://github.com/finktheartist/sakuga-vfx/tree/main/toggle).
4. Giữ nút thật với `role="switch"`, `aria-checked` và vùng bấm cao tối thiểu 44 px. Giảm bề ngang ở màn hình 360 px trở xuống để header có đủ chỗ. `ThemeProvider` đồng bộ ba vị trí và lưu chế độ. Hai nút Sáng/Tối trong gallery điều khiển bản xem trước. Thử Tab, Space, Enter, bấm nhanh hai lần, tải lại trang, chuyển theme, mô phỏng lỗi ảnh và bật reduced motion. Khi giảm chuyển động, chỉ cập nhật vị trí và hình huy hiệu.

## 5. Kiểm thử và bàn giao

- Chạy `npm run verify` và build ứng dụng. Đọc kết quả `check:icons`, `check:palette`, typecheck. Bản static review dùng quy trình trong [SKILLS_UPDATE.md](SKILLS_UPDATE.md).
- Mở Cài đặt ở desktop và mobile. Chọn theme trong gallery, thử sáng/tối, Hủy và Áp dụng, thử bàn phím, tải lại. Kiểm tra cả VI và EN. So sánh chữ và nền thực tế, nhắm WCAG AA 4.5:1 cho chữ thường. Kiểm tra glyph tiếng Việt nếu đổi font.
- Mở landing, Studio, bài học, thư viện và Cài đặt. Kiểm tra hai ảnh mẫu, GIF ở 10 giây, icon theo theme, minh họa góc không lặp, một thanh Sakuga ở 0%, một giá trị giữa và 100%. Bật reduced motion và thử tương tác.
- Khi dùng bản public, kiểm tra các route và URL ảnh/GIF/module mới sau khi deploy. Nếu hạ tầng trình duyệt lỗi, báo rõ phạm vi xác minh và chạy các kiểm tra file, DOM và HTTP còn làm được.
- Gói ZIP frontend có thể mang theo tài liệu này và `scripts/themes/build_assets.py`. Giữ nguyên API routes, cấu hình nhà cung cấp AI, credentials, dữ liệu và phụ thuộc runtime khi áp dụng bộ theme.

### Prompt sử dụng trong ChatGPT

> Đọc và áp dụng THEMES_SKILLS.md trong EdusGPT. Thêm [anime], palette [màu], mascot [nhân vật] cầm [giáo cụ], VFX nhẹ mang hình [motif]. Tự tạo atlas và cặp ảnh mẫu bằng ImageGen, chạy script render, nối theme sáng/tối cùng VI/EN, kiểm thử và cập nhật bản public hiện có nếu được yêu cầu. Hoàn thành một lượt và nêu rõ những gì đã xác minh.

## Các bộ skill theo phong cách

Khi áp dụng sang project, dùng [PLANS.md](../skills/PLANS.md) để chọn hướng rồi lập kế hoạch trước khi rework. [Điểm vào của skill](../skills/SKILL.md)

| Bộ | Theme | Icon | VFX | Trọng tâm |
|---|---|---|---|---|
| Default | [Theme](../skills/THEMES_SKILLS_DEFAULT.MD) | [Icon](../skills/ICONS_DEFAULT.MD) | [VFX](../skills/VFX_DEFAULT.MD) | Màu thương hiệu và hiệu ứng nhẹ. |
| Anime | [Theme](../skills/THEMES_SKILLS_ANIME.MD) | [Icon](../skills/ICONS_ANIME.MD) | [VFX](../skills/VFX_ANIME.MD) | Nét tạo hình và động tác theo từng phim. |
| AI Studio | [Theme](../skills/THEMES_SKILLS_AI.MD) | [Icon](../skills/ICONS_AI.MD) | [VFX](../skills/VFX_AI.MD) | Màu và linh vật theo từng nguồn cảm hứng AI. |
