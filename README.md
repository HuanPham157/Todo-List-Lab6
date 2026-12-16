# Việc học của tôi — Lab 06

Ứng dụng Todo học tập dùng Vite + React, lưu việc trong `localStorage`, và có unit, integration, E2E tests. Các chức năng F1–F6 đã được triển khai qua các pull request vào `main`.

## Chạy cục bộ

Yêu cầu Node.js 24.

```sh
npm ci
npm run dev
npm test
npx playwright install chromium
npm run test:e2e
```

## Quy trình PR

Tạo một nhánh cho mỗi chức năng, viết test cùng chức năng, mở PR vào `main`, chờ CI xanh, tự review tab Files changed rồi merge. Không push trực tiếp lên `main`.

## Firebase Crashlytics (tùy chọn)

Sao chép `.env.example` thành `.env.local` và điền cấu hình Firebase Web app. Không commit `.env.local`; nhập các biến tương ứng vào Vercel cho Production và Preview. Không có Firebase config thì app và CI vẫn chạy mà không khởi tạo Firebase.

Crashlytics cho Web đang là Preview và yêu cầu project Firebase Blaze cùng quyền Owner để bật trong Firebase Console. Đặt cảnh báo ngân sách trước khi bật dịch vụ tính phí. SDK được khởi tạo tại entry point để bắt cả lỗi xảy ra khi ứng dụng đọc dữ liệu lúc render ban đầu. Sau khi triển khai, dùng `?debug=1` để hiện nút `Gây lỗi thử`. Mã phiên bản được lấy từ commit SHA Vercel.

## Báo cáo

Điền kết quả thật vào `docs/BAO_CAO.md`; lưu ảnh chụp vào `docs/images/`.
