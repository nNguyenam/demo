# Đề xuất dự án — AnatomAR (Bài tập lớn CSE122)

## 1. Bối cảnh bài tập
AnatomAR là sản phẩm học tập cuối kỳ môn **CSE122 — Phát triển ứng dụng web cơ bản** do nhóm 3 sinh viên thực hiện. Ứng dụng hướng tới việc hỗ trợ sinh viên năm nhất tiếp cận kiến thức giải phẫu học (trọng tâm là hệ tuần hoàn và các hệ cơ quan chính) một cách trực quan ngay trên trình duyệt.

## 2. Vấn đề cần giải quyết
- Tài liệu giải phẫu truyền thống thường là hình ảnh 2D tĩnh, khó hình dung cấu trúc không gian 3 chiều và đường đi của dòng máu.
- Sinh viên cần công cụ kết hợp giữa đọc bài học, quan sát mô hình 3D tương tác, ôn tập nhanh bằng Flashcard và tự kiểm tra bằng trắc nghiệm.

## 3. Mục tiêu
- Xây dựng website học liệu giải phẫu chạy thuần frontend (HTML, CSS, JavaScript), không phụ thuộc backend phức tạp.
- Kết hợp mô hình `.glb` thật với sơ đồ SVG tương tác và bộ câu hỏi trắc nghiệm.
- Phân quyền rõ ràng theo các vai trò: Khách, Sinh viên, Giảng viên, Quản trị viên.

## 4. Đối tượng sử dụng & Vai trò
- **Khách:** Xem trang chủ, hệ cơ quan tổng quan, mô hình mẫu và giới thiệu.
- **Sinh viên:** Học bài, xem mô hình 3D, ôn Flashcard, làm trắc nghiệm và theo dõi tiến độ cá nhân.
- **Giảng viên:** Xem tổng quan lớp học, quản lý bài học, ngân hàng câu hỏi và tiến độ sinh viên.
- **Quản trị viên:** Quản lý tài khoản người dùng, cấu hình hệ cơ quan, thư viện mô hình và cấu hình hệ thống.

## 5. Phạm vi MVP
- Giao diện SPA điều hướng bằng hash route trong `index.html`.
- Dữ liệu mẫu từ `db.json` kết hợp `localStorage` để lưu phiên đăng nhập và tiến độ học tập.
- 9 mô hình `.glb` thật trong `assets/models/` cùng mô hình minh họa dựng bằng Three.js.

## 6. Cách truyền đạt kiến thức
- **Khám phá trực quan:** Bản đồ hệ tuần hoàn, Tim 3D, Cơ thể 3D, Cơ quan 3D.
- **Học tập có hệ thống:** Bài học theo chương/hệ cơ quan.
- **Ghi nhớ & Đánh giá:** Flashcard lật thẻ, Trắc nghiệm chấm điểm ngay và bảng Tiến độ.

## 7. Công nghệ sử dụng
- HTML5, CSS3 (Responsive), JavaScript (ES6+, không framework).
- Three.js (`three.min.js`, `GLTFLoader.js`, `OrbitControls.js`).
- Mock API tĩnh (`db.json`) và `localStorage`.

## 8. Giới hạn của bản demo
- Không có backend thật và không kết nối cơ sở dữ liệu tập trung.
- Dữ liệu tài khoản, mật khẩu và tiến độ lưu cục bộ trên trình duyệt (`localStorage`), chỉ dùng cho mục đích minh họa học tập.
