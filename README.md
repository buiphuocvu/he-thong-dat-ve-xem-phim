# Hệ thống đặt vé xem phim

Ứng dụng web hiển thị danh sách vé xem phim theo loại ghế, được xây dựng với React và TypeScript. Người dùng có thể xem các vé VIP được lọc tự động từ danh sách vé tổng hợp.

## Tech Stack

- **React 19** — UI framework
- **TypeScript** — Type-safe JavaScript
- **Vite** — Build tool & dev server
- **ESLint** — Code linting

## Features

- Định nghĩa union type `SeatType` cho 3 loại ghế: `standard`, `vip`, `couple`
- Interface `Ticket` với đầy đủ thông tin: ID, tên phim, loại ghế, giá vé
- Hàm generic `filterByField<T, K>` dùng để lọc danh sách theo bất kỳ trường nào
- Hiển thị danh sách vé VIP được lọc từ dữ liệu mẫu
- Giá vé định dạng theo chuẩn tiền tệ Việt Nam (VNĐ)
- Giao diện đơn giản, rõ ràng với card style cho từng vé

## Screenshots

![Home screen](public/screenshot.png)

## How to run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Mở trình duyệt tại [http://localhost:5173](http://localhost:5173)

## Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```
