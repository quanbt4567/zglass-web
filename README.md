# ZGlass Web — Official Landing Page

**Live Website:** https://zglass-web.vercel.app/

Trang web giới thiệu chính thức của **ZGlass** — ứng dụng Zalo PC siêu nhẹ viết bằng Rust với giao diện kính mờ Liquid Glass, hình nền cho tất cả đoạn chat và Trợ lý AI tích hợp.

## Tính năng trên web
- **Bản mô phỏng ZGlass tương tác trực tiếp** (dữ liệu mẫu 100% ẩn danh): đổi 4 hình nền chung Liquid Glass, chỉnh độ dịu nền, nghe thử voice waveform, dùng thử Trợ lý AI (Tóm tắt, Việc cần làm, Gợi ý trả lời, Viết lại lịch sự) và xem trước Nhật ký & Zalo Video.
- **Tự động đồng bộ phiên bản mới nhất từ GitHub Releases** (`quanbt4567/zglass`) và tự nhận diện hệ điều hành (Windows / macOS / Linux).
- **Hỗ trợ song ngữ Việt / Anh** và chuẩn sẵn cấu hình triển khai 1 chạm trên **Vercel**.

## Chạy cục bộ
```bash
npm install
npm run dev
```

## Build & Deploy Vercel
```bash
npm run build
```
Import trực tiếp repo này vào [Vercel](https://vercel.com/new) — Vercel tự nhận diện Vite và deploy tự động qua `vercel.json`.
