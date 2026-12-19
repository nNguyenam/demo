# Báo cáo sử dụng AI (`docs/ai-usage-report.md`)

## 1. Công cụ AI sử dụng
- Trợ lý lập trình AI hỗ trợ rà soát mã nguồn, kiểm tra giao diện và chuẩn hóa tài liệu môn học.

## 2. Prompt chính
- Rà soát và sửa lỗi giao diện responsive trên desktop/mobile, kiểm tra luồng đăng nhập theo vai trò.
- Tinh gọn menu điều hướng, bổ sung dữ liệu mock `db.json`, kiểm tra phân quyền route và hoàn thiện bộ tài liệu `docs/`, `design/`, `README.md`.

## 3. Phần AI hỗ trợ
- Phát hiện lỗi tràn ngang header ở độ phân giải `1280×800` và `390×844` do breakpoint CSS và số lượng tab điều hướng.
- Đề xuất cấu trúc `db.json` gồm 8 entity và hàm `loadMockDb()` đọc `db.json` có fallback `localStorage`.
- Hỗ trợ lập bảng ánh xạ màn hình (`docs/screen-list.md`) và rà soát phân quyền 403/404.

## 4. Phần nhóm tự chỉnh sửa
- Kiểm tra nội dung chuyên môn giải phẫu tiếng Việt, lựa chọn và kiểm thử các mô hình `.glb` trong `assets/models/`.
- Xác nhận phân công nhiệm vụ từng thành viên và kiểm thử thực tế trên trình duyệt.

## 5. Lỗi phát hiện
- Header bị tràn ngang khi đăng nhập tài khoản Giảng viên ở `1280×800`.
- Thiếu `db.json` ở thư mục gốc và thiếu kiểm tra bảo vệ route trực tiếp khi người dùng gõ URL `#/giang-vien` hoặc `#/quan-tri`.

## 6. Cách kiểm chứng
- Chạy server tĩnh (`py -m http.server 8080`) và kiểm thử trực tiếp trên trình duyệt ở kích thước desktop và mobile.
- Kiểm tra cú pháp JSON của `db.json` và kiểm tra console không phát sinh lỗi JavaScript.

## 7. Kiến thức nhóm hiểu được
- Cách tổ chức SPA bằng hash routing trong JavaScript thuần.
- Cách xử lý responsive CSS, tránh tràn ngang và bảo vệ route theo vai trò người dùng ở mức frontend demo.
