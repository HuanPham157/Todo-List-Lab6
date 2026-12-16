# Việc học của tôi — Lab 06

Ứng dụng Todo học tập được triển khai theo từng pull request. Nhánh `main` chứa nền tảng giao diện và CI; các chức năng F1–F6 sẽ được bổ sung theo từng feature branch, kèm test.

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

## Báo cáo

Điền kết quả thật vào `docs/BAO_CAO.md`; lưu ảnh chụp vào `docs/images/`.
