# Báo cáo bài thực hành CI/CD

> Điền thông tin và chèn ảnh chụp thật của bạn vào `docs/images/`. Không tự tạo số liệu hoặc kết quả.

## Thông tin

- Họ tên:
- Mã số sinh viên:
- Repo GitHub: https://github.com/HuanPham157/Todo-List-Lab6
- Website production trên Vercel:

## Phần 1 — Website và kiểm thử

- Unit/integration test: ___ test. Ảnh: `docs/images/npm-test.png`
- E2E test: ___ test. Ảnh: `docs/images/e2e-tests.png`

## Phần 2 — GitHub Actions

- Ảnh workflow CI xanh: `docs/images/ci-green.png`
- Ảnh pull request có CI đỏ và dòng log lỗi: `docs/images/ci-red.png`

## Phần 3 — Bảo vệ nhánh và pull request

- Ảnh cấu hình bảo vệ `main`: `docs/images/branch-protection.png`
- Ảnh thông báo chặn push thẳng lên `main`: `docs/images/direct-push-blocked.png`
- Danh sách tối thiểu 3 PR đã merge:
  1.
  2.
  3.

## Phần 4 — Vercel

- Link Preview:
- Link Production:
- Thời gian merge đến khi Production cập nhật:
- Ảnh deploy: `docs/images/vercel-preview.png`

## Mở rộng A — Firebase Crashlytics

- Ảnh lỗi thử: `docs/images/crashlytics-test-error.png`
- Ảnh issue từ dữ liệu localStorage hỏng, có mã phiên bản: `docs/images/crashlytics-corrupt-storage.png`
- PR sửa lỗi kèm test hồi quy:
- Ảnh lỗi đã bắt sau khi sửa: `docs/images/crashlytics-handled-error.png`

### Câu hỏi

- Vì sao test ở Phần 1 không phát hiện lỗi này? Vì các test ban đầu dùng dữ liệu localStorage hợp lệ, chưa kiểm tra trường hợp JSON bị hỏng. `JSON.parse` ném lỗi khi ứng dụng đọc dữ liệu nên giao diện không render được.
- Bằng thông tin nào trên Crashlytics xác nhận bản sửa có hiệu lực? Sau khi sửa, trang vẫn render với danh sách rỗng; Crashlytics ghi nhận lỗi đã bắt (handled) cùng phiên bản commit mới, thay vì lỗi crash không được bắt. Hãy đối chiếu mã phiên bản hiển thị thực tế trên issue.
