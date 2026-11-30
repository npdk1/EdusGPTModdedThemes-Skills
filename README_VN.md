<p align="center">
  <img src="docs/branding/edusgpt-mark.webp" width="92" height="92" alt="Logo Play anime của EdusGPT">
</p>

<h1 align="center">EdusGPTModded<wbr>Themes-Skills</h1>

<p align="center">
  <strong>Bộ skill làm theme, icon và VFX cho frontend</strong><br>
  Học kỹ thuật từ giao diện EdusGPT rồi áp dụng vào website của bạn.
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>Tiếng&nbsp;Việt</strong> · <a href="skills/SKILL.md">Hướng&nbsp;dẫn&nbsp;skill</a> · <a href="skills/EXAMPLES.md">Ví&nbsp;dụ</a> · <a href="#showcase-edusgpt">Showcase</a> · <a href="https://edusgpt-ui-review.roomycatfish6.chatgpt.site/">Xem&nbsp;demo</a>
</p>

<p align="center">
  <a href="https://github.com/npdk1/EdusGPTModdedThemes-Skills"><img src="docs/branding/badges/source.png" height="20" alt="Mã nguồn GitHub"></a>
  <a href="LICENSE"><img src="docs/branding/badges/license.png" height="20" alt="Giấy phép MIT"></a>
  <a href="#showcase-edusgpt"><img src="docs/branding/badges/themes.png" height="20" alt="31 theme EdusGPT"></a>
  <a href="https://nextjs.org/"><img src="docs/branding/badges/next.png" height="20" alt="Mẫu dùng Next.js 16.3.6"></a>
</p>

---

## Bắt đầu với project của bạn

1. Mở repo muốn sửa trong coding agent. Cho agent đọc thư mục `skills/` từ gói này.
2. Chỉ agent tới `skills/SKILL.md` và ghi route hoặc control cần thay đổi. Chọn Default, Anime, AI hoặc **Auto** cho những quyết định muốn giao cho agent.
3. Agent xác định repo đích, đọc phần EdusGPT liên quan và ánh xạ kỹ thuật vào component thật của web bạn. Khi brief đủ, agent nêu plan, triển khai, kiểm tra và sửa lỗi trong cùng lượt.

**Prompt để chép và sửa**

> Đọc `skills/SKILL.md` của EdusGPTModdedThemes-Skills. Lấy repo đang mở làm project đích. Chạy one-shot để sửa theme, icon và VFX cho [route hoặc control]. Dùng [Default / Anime / AI / Auto] và giữ [hành vi hoặc ràng buộc hiện có]. Đọc phần EdusGPT phù hợp rồi ánh xạ kỹ thuật vào component thật. Nêu plan ngắn, triển khai, thử thao tác thật và sửa lỗi trước khi bàn giao.

Agent có thể tự chọn các chi tiết thị giác dựa trên giao diện đích. Câu hỏi có lựa chọn dùng khi quyết định còn thiếu sẽ làm kết quả khác đáng kể. [Áp dụng vào project của bạn](skills/APPLY_TO_PROJECT.md) · [Prompt one-shot và tiêu chí bàn giao](skills/ONE_SHOT.md) · [Cách lập plan và dùng Auto](skills/PLANS.md)

## Showcase EdusGPT

Mỗi ảnh nhỏ ghép menu danh mục bên trái với trang chủ của chính theme đó bên phải. Cả hai được chụp trong Chromium sau khi chọn theme trực tiếp trên ứng dụng. Trên bản review, vào **Cài đặt → Giao diện → Duyệt chủ đề** để thử. [Mở Cài đặt giao diện](https://edusgpt-ui-review.roomycatfish6.chatgpt.site/setup/#appearance) · [Mở bài học mẫu](https://edusgpt-ui-review.roomycatfish6.chatgpt.site/lesson/?c=sample-newton-2)

### Default

Classic là giao diện trung tính. Bàn học Toán và Phòng thí nghiệm có bảng màu và hình minh họa theo môn học. Hàng trên là chế độ sáng, hàng dưới là chế độ tối.

![Menu riêng của Classic, Bàn học Toán và Phòng thí nghiệm cạnh trang chủ ở cả hai chế độ](docs/screenshots/default.webp)

### Anime

Ảnh ghép gồm 23 theme lấy cảm hứng từ Naruto, One Piece, Demon Slayer, Jujutsu Kaisen và các tác phẩm khác. Mỗi theme có hình minh họa, linh vật, bảng màu và hiệu ứng riêng.

![Ảnh ghép 23 theme anime EdusGPT, mỗi theme có menu danh mục riêng](docs/screenshots/anime.webp)

### AI Studio

Năm theme dùng năm nhận diện khác nhau. ChatGPT dùng các vòng sứ đan nhau. Claude Code dùng cua pixel cam lấy cảm hứng từ Clawd. DeepSeek dùng cá voi xanh cobalt, Gemini dùng tia sao bốn cánh chuyển sắc, còn Grok dùng vòng đen bạc cắt chéo.

![Năm trang chủ AI Studio đi cùng menu danh mục của từng theme](docs/screenshots/ai-studio.webp)

### Xem VFX chuyển động

Tám GIF đầu minh họa hiệu ứng chạy và kết thúc của thanh Sakuga. Hai GIF cuối là công tắc sáng/tối của DeepSeek và Grok. Hiệu ứng được chụp theo khung hình bằng Chromium từ CSS thực tế của frontend và phóng to để dễ quan sát.

| Hiệu ứng | Hiệu ứng |
|---|---|
| **Naruto · Lá xoáy**<br>![Naruto · Lá xoáy](docs/screenshots/vfx/01-leaf-eddy.gif) | **Demon Slayer · Đỉnh sóng**<br>![Demon Slayer · Đỉnh sóng](docs/screenshots/vfx/02-water-crest.gif) |
| **Demon Slayer · Tàn lửa bung**<br>![Demon Slayer · Tàn lửa bung](docs/screenshots/vfx/03-cinder-burst.gif) | **Jujutsu Kaisen · Tia chớp giật nhịp**<br>![Jujutsu Kaisen · Tia chớp giật nhịp](docs/screenshots/vfx/04-lightning-steps.gif) |
| **Bocchi the Rock! · Nhịp guitar**<br>![Bocchi the Rock! · Nhịp guitar](docs/screenshots/vfx/05-guitar-rhythm.gif) | **ChatGPT · Vệt vòng đan**<br>![ChatGPT · Vệt vòng đan](docs/screenshots/vfx/06-interwoven-loops.gif) |
| **Claude Code · Càng cua pixel**<br>![Claude Code · Càng cua pixel](docs/screenshots/vfx/07-pixel-claws.gif) | **Gemini · Tia sao lăng kính**<br>![Gemini · Tia sao lăng kính](docs/screenshots/vfx/08-prism-spark.gif) |
| **DeepSeek · Gạt sáng/tối với gợn sonar**<br>![DeepSeek · Gạt sáng/tối với gợn sonar](docs/screenshots/vfx/09-sonar-switch.gif) | **Grok · Gạt sáng/tối với nét cắt bạc**<br>![Grok · Gạt sáng/tối với nét cắt bạc](docs/screenshots/vfx/10-silver-slice.gif) |

## Từ mẫu EdusGPT sang website của bạn

| Trong mẫu EdusGPT | Áp dụng vào project đích |
|---|---|
| Token theme cho bề mặt, chữ, nút và focus | Dùng style hoặc design system đang có. Chọn bảng màu từ thương hiệu và nội dung của website. |
| Icon theo vai trò, kèm ảnh dự phòng | Ánh xạ các control thật như link ngoài, bộ lọc và giỏ hàng vào hệ icon của website. |
| Thanh tải và công tắc phát hiệu ứng theo trạng thái thật | Phát VFX khi có thao tác hoặc kết quả đã xác nhận. Giữ hành vi bàn phím và reduced motion. |

Với mỗi thay đổi, agent ghi repo đích, kỹ thuật lấy từ mẫu, component hoặc route thật và cách kiểm. Nếu chỉ tải gói skills, agent vẫn có thể đọc bản tham chiếu EdusGPT trong tài liệu. [Kiến trúc và kỹ thuật EdusGPT](skills/EDUSGPT.MD)

## Ví dụ theo loại website

| Project | Phần agent có thể sửa | Điểm phải kiểm |
|---|---|---|
| **Portfolio cá nhân** | Trang chủ, thẻ dự án, icon link ngoài, menu mobile | Link đến đúng case study, dùng được bằng bàn phím, tiêu đề dài đọc được trên mobile |
| **Web bán hàng** | Thẻ sản phẩm, bộ lọc, icon giỏ và phản hồi thêm giỏ | Lọc đúng, chọn được biến thể, giá và số lượng giỏ theo dữ liệu thật |
| **Dashboard SaaS** | Sidebar, thẻ số liệu, bảng và trạng thái tải | Giữ lọc, sắp xếp, trạng thái trống/lỗi và reduced motion |
| **Docs hoặc blog kỹ thuật** | Mục lục, khối code, tìm kiếm và nút sao chép | Anchor hoạt động, copy báo đúng kết quả, đọc và điều hướng tốt trên màn hình hẹp |
| **Landing page dịch vụ** | Hero, thẻ dịch vụ, menu mobile và phản hồi form | CTA dẫn đúng đích, form giữ validation, hiệu ứng chỉ chốt sau khi gửi thành công |

Mỗi ví dụ có prompt dùng ngay, một phần UI để làm và kiểm trước, cùng tiêu chí hoàn tất. [Đọc năm ví dụ đầy đủ](skills/EXAMPLES.md)

## Chọn bộ thiết kế

| Bộ | Hướng chính | Tài liệu |
|---|---|---|
| **Default** | Phát triển từ thương hiệu và nội dung của project. | [Theme](skills/THEMES_SKILLS_DEFAULT.MD) · [Icon](skills/ICONS_DEFAULT.MD) · [VFX](skills/VFX_DEFAULT.MD) |
| **Anime** | Dùng cùng mô-típ xuyên suốt bảng màu, hình ảnh và chuyển động. | [Theme](skills/THEMES_SKILLS_ANIME.MD) · [Icon](skills/ICONS_ANIME.MD) · [VFX](skills/VFX_ANIME.MD) |
| **AI** | Lấy cảm hứng từ một nhận diện để tạo theme có hệ icon và chuyển động riêng. | [Theme](skills/THEMES_SKILLS_AI.MD) · [Icon](skills/ICONS_AI.MD) · [VFX](skills/VFX_AI.MD) |

Dùng tài liệu chung để kiểm tích hợp và khả năng truy cập. [Token theme](skills/THEMES_SKILL.MD) · [Icon và ảnh dự phòng](skills/ICONS.MD) · [Tương tác và chuyển động](skills/VFX.MD)

## Chạy mẫu EdusGPT trên máy

Thư mục `edusgpt_frontend/` là project mẫu của bộ skills, có dữ liệu bài học và tài nguyên public đi kèm. Dùng Node.js 22.19 trở lên để chạy mẫu.

```bash
cd edusgpt_frontend
npm ci
npm run dev
```

Mở trang và vào **Cài đặt → Giao diện → Duyệt chủ đề**. Chạy `npm run verify` để kiểm thử repo mẫu và `npm run build -- --webpack` để xuất bản tĩnh. [Mở frontend trên máy](http://127.0.0.1:3000) · [Hướng dẫn chạy và build mẫu](edusgpt_frontend/README.md)

```text
.
├── README.md
├── README_VN.md
├── LICENSE
├── skills/               Điểm vào, quy trình áp dụng, ví dụ và các bộ thiết kế
├── docs/                 Logo, bảng ảnh chụp và GIF VFX
└── edusgpt_frontend/     Mã nguồn EdusGPT tham chiếu chạy được
```

## Vì sao mình chia sẻ bộ skills này

Mình làm một bản cập nhật frontend cho dự án EdusGPT của nhóm. Việc đưa bản cập nhật vào dự án chính không nhận được sự đồng thuận của nhóm, nên mình chia sẻ riêng bộ skills và bản mẫu chạy được. Nhóm khác có thể dùng quy trình này với nội dung và giao diện của họ.

## Ghi công và giấy phép

- Frontend và giao diện EdusGPT trước khi mod lấy từ dự án EdusGPT của @npdk1. Bản mẫu trong bộ skills phát triển từ giao diện đó với theme, hình minh họa và hiệu ứng tùy biến. [Mã nguồn EdusGPT gốc trước khi mod](https://github.com/npdk1/EdusGPT)
- Tham chiếu chuyển động của finktheartist. [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx)
- Mã nguồn EdusGPT theo giấy phép MIT. Font và tài nguyên bên thứ ba giữ thông báo giấy phép riêng. [Giấy phép MIT](LICENSE)
