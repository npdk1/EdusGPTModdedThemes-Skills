# Cập nhật frontend EdusGPT từ ZIP

Áp dụng gói frontend cho thư mục ứng dụng có `package.json`, `src/app` và `public`. Trong repo `tlkha06112007/Group05ProjectAI-1`, thư mục này là `EdusGPT-main/`. Gói đi kèm chứa một lớp cập nhật theo đường dẫn tương đối, cùng `FRONTEND_MANIFEST.json` ghi phiên bản nguồn, danh sách tệp và SHA-256.

## Phạm vi cập nhật

- Giao diện trong `src/app/` và `src/components/`, tài nguyên giao diện trong `public/` và các tệp hỗ trợ được liệt kê trong manifest.
- Giữ nguyên `src/app/api/`, `src/lib/ai/`, `src/lib/server/`, cấu hình nhà cung cấp và model, `data/`, các tệp `.env*`, manifest triển khai và cấu hình Next.js của repo đích.
- Dùng `package.json` và lockfile của repo đích. Bộ giao diện này dùng các dependency hiện có của EdusGPT.
- Giao diện vẫn gọi các API gốc. Chip model của bản Node.js lấy `ai.model` từ `/api/health`, theo backend đang chạy và cấu hình đang dùng.

Để tạo một theme mới, dùng [THEMES_SKILLS.md](THEMES_SKILLS.md) và công cụ phát triển trong `scripts/themes/` của gói frontend.

## Khi nhận ZIP giao diện mới

1. Xác định đúng thư mục ứng dụng. Xem `git status --short` để nhận diện các sửa đổi đang có trước khi áp dụng.
2. Mở ZIP ở thư mục tạm. Đọc manifest, kiểm tra SHA-256 và xác nhận mỗi đường dẫn trong `frontend/` nằm trong phạm vi cập nhật. Từ chối đường dẫn tuyệt đối, `..`, liên kết tượng trưng và tệp cấu hình hoặc dữ liệu backend.
3. So sánh các tệp giao diện trùng tên với repo đích. Với tệp đã tùy biến hoặc repo khác commit gốc của ZIP, ghép từng thay đổi liên quan và giữ các cập nhật hợp lệ của repo đích.
4. Sao chép đúng từng tệp trong `frontend/` vào đường dẫn tương ứng trong ứng dụng. Các đường dẫn `frontend/src/…` và `frontend/public/…` lần lượt vào `EdusGPT-main/src/…` và `EdusGPT-main/public/…`. Gói chỉ thêm hoặc thay tệp được liệt kê.
5. Kiểm tra lại diff. Đường dẫn API, cấu trúc cấu hình, dữ liệu lưu và các tệp khóa phải khớp với trạng thái trước khi áp dụng.

## Xác minh

Chạy trong thư mục ứng dụng:

```bash
npm run verify
npm run dev
```

Mở landing, Studio, trình phát, thư viện và Cài đặt. Kiểm tra các ảnh bìa, trình chọn chủ đề, sáng/tối, đổi ngôn ngữ và VFX. Đối chiếu model trên chip với dữ liệu đã lọc từ backend:

```bash
curl -fsS http://127.0.0.1:3000/api/health | jq '{ok, provider: .ai.provider, model: .ai.model}'
```

Thử mở một bài đã lưu để xác nhận thư viện vẫn đọc cùng dữ liệu. Sau khi kiểm tra, báo rõ các tệp đã áp dụng, các xung đột đã ghép và kết quả kiểm thử.

## Bản xuất tĩnh

Bản tĩnh dùng các bài có sẵn từ source. Khi cần hiện tên model, truyền đúng tên đã đọc từ backend vào `NEXT_PUBLIC_EDUSGPT_CONFIG_MODEL` ở bước build tĩnh. Chỉ truyền tên model công khai. Bản Node.js đọc trực tiếp `/api/health` khi chạy và dùng cấu hình server hiện hành.

Giữ frontend tĩnh tách khỏi build Node.js. Tạo bài qua AI, tạo giọng TTS trên server, cập nhật khóa và lưu vào thư viện cần backend gốc. Endpoint và dữ liệu backend được kiểm tra ở bản Node.js.
