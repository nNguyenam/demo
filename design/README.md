# Tài liệu thiết kế giao diện (`design/README.md`)

## 1. Mockup / Wireframe cần có
- Trang chủ & điều hướng chính (desktop và mobile).
- Màn hình đăng nhập / đăng ký theo vai trò.
- Giao diện học tập (Bài học, Bản đồ hệ tuần hoàn, Tim 3D, Flashcard, Trắc nghiệm).
- Bảng điều khiển Giảng viên và Quản trị viên.

## 2. Sơ đồ điều hướng
- **Menu chính:** `Trang chủ` → `Hệ cơ quan` → `Bài học` → `Bản đồ` → `Tim 3D` → `Flashcard` → `Luyện tập` → `Tiến độ` (+ `Giảng viên` / `Quản trị` theo quyền).
- **Liên kết phụ:** `Giới thiệu` đặt ở footer; `Cơ thể 3D` và `Cơ quan 3D` truy cập qua route trực tiếp hoặc từ khu vực khám phá.

## 3. Các trạng thái giao diện
- **Đang tải:** Hiển thị bộ đếm/loader ECG khi chuyển trang hoặc tải mô hình 3D.
- **Rỗng:** Hiển thị `.empty-state` khi chưa có dữ liệu tiến độ hoặc câu hỏi.
- **Thành công / Thông báo:** Hiển thị toast góc màn hình (`#toastArea`, `aria-live="polite"`).
- **Lỗi / Từ chối quyền:** Thông báo lỗi form (`role="alert"`), màn hình `403` và `404`.

## 4. Liên kết thiết kế (Figma / Canva)
- Hiện tại **chưa có** liên kết Figma/Canva chính thức cho bản thiết kế; giao diện được hoàn thiện trực tiếp trên HTML/CSS của dự án.
