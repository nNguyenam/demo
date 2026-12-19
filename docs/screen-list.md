# Danh sách màn hình & Ánh xạ Route (`docs/screen-list.md`)

> Ứng dụng sử dụng kiến trúc **SPA (Single Page Application)**, toàn bộ màn hình được render động vào `#app` trong `index.html` thông qua hash router (`js/main.js`), không tách thành các file HTML riêng.

| Vai trò | Tên màn hình theo đề bài | Route thực tế | Module / Tệp triển khai | Mục tiêu nghiệp vụ | CRUD | Trạng thái hỗ trợ | Ghi chú hoàn thành |
|---|---|---|---|---|---|---|---|
| Khách | Trang chủ / Đề xuất chủ đề | `#/` | `js/modules/views.js` | Giới thiệu tổng quan, lộ trình gợi ý, truy cập nhanh | Đọc | Thành công, Đang tải | Hoàn thành |
| Khách | Hệ cơ quan tổng quan | `#/he-co-quan` | `js/modules/views.js` | Khám phá các hệ cơ quan chính | Đọc | Thành công, Rỗng | Hoàn thành |
| Khách | Mô hình mẫu (Tim 3D) | `#/tim-3d` | `js/modules/heart3d.js` | Quan sát `heart.glb`, hotspot & dòng máu | Đọc | Đang tải, Thành công, Lỗi | Hoàn thành |
| Khách / SV | Bản đồ hệ tuần hoàn | `#/ban-do` | `js/modules/map.js` | Sơ đồ tương tác hệ tuần hoàn & liên kết Cơ thể 3D | Đọc | Đang tải, Thành công, Lỗi | Hoàn thành |
| Khách / SV | Cơ thể người 3D (mở rộng) | `#/co-the-3d` | `js/modules/body3d.js` | Khám phá hệ cơ & xương 3D | Đọc | Đang tải, Thành công, Lỗi | Giữ route, bỏ khỏi menu chính |
| Khách / SV | Thư viện cơ quan 3D | `#/co-quan-3d` | `js/modules/organs3d.js` | Xem các mô hình cơ quan `.glb` | Đọc | Đang tải, Thành công, Lỗi | Giữ route, bỏ khỏi menu chính |
| Sinh viên | Học theo hệ / Giáo trình | `#/bai-hoc`, `#/bai-hoc/:id` | `js/modules/views.js` | Đọc bài học chi tiết, đánh dấu đã học | Đọc, Cập nhật | Thành công, Rỗng | Hoàn thành |
| Sinh viên | Flashcard | `#/flashcard` | `js/modules/flashcards.js` | Ôn tập thẻ ghi nhớ, đánh dấu đã thuộc | Đọc, Cập nhật | Thành công, Hoàn thành | Hoàn thành |
| Sinh viên | Trắc nghiệm ghi nhớ | `#/luyen-tap`, `#/luyen-tap/:id` | `js/modules/quiz.js` | Làm bài trắc nghiệm, chấm điểm ngay | Tạo, Đọc | Đang chờ, Hoàn thành | Hoàn thành |
| Sinh viên | Bảng điều khiển / Tiến độ | `#/tien-do` | `js/modules/views.js` | Theo dõi số bài đã học, lịch sử điểm | Đọc, Xóa (reset) | Thành công, Rỗng | Hoàn thành |
| Giảng viên | Bảng điều khiển giảng viên | `#/giang-vien` | `js/modules/auth.js` | Tổng quan học liệu, tiến độ sinh viên, bài học, câu hỏi | Tạo, Đọc, Sửa, Xóa | Thành công, Rỗng, Bị từ chối (403) | Hoàn thành |
| Quản trị viên | Bảng điều khiển quản trị | `#/quan-tri` | `js/modules/admin.js` | Quản lý người dùng, hệ cơ quan, mô hình, cấu hình | Tạo, Đọc, Sửa, Vô hiệu hóa, Xóa | Thành công, Vô hiệu hóa, Bị từ chối (403) | Hoàn thành |
| Dùng chung | Đăng nhập | `#/dang-nhap` | `js/modules/auth.js` | Đăng nhập bằng Gmail hoặc MSV/MGV | Đọc | Thành công, Lỗi | Hoàn thành |
| Dùng chung | Đăng ký | `#/dang-ky` | `js/modules/auth.js` | Tạo tài khoản Sinh viên / Giảng viên demo | Tạo | Thành công, Lỗi, Vô hiệu hóa | Hoàn thành |
| Dùng chung | Giới thiệu | `#/gioi-thieu` | `js/modules/views.js` | Thông tin môn học & hướng dẫn sử dụng | Đọc | Thành công | Chuyển liên kết xuống footer |
| Dùng chung | Quên mật khẩu / Hồ sơ / Cài đặt / Thông báo | Chưa tách route riêng | `js/modules/auth.js`, `js/main.js` | Thông báo dùng toast; hồ sơ hiển thị trên header chip | Đọc | Thành công | Ghi nhận ở mức demo tối giản |
| Dùng chung | 403 / 404 | Route không hợp lệ hoặc sai quyền | `js/main.js` | Chặn truy cập trái phép & báo trang không tồn tại | Đọc | Bị từ chối, Lỗi | Hoàn thành |
