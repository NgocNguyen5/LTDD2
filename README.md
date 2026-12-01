EventHub – Event Discovery Mobile App

EventHub là ứng dụng di động giúp người dùng khám phá, tìm kiếm và quản lý các sự kiện yêu thích. Ứng dụng được xây dựng bằng React Native và Expo với giao diện hiện đại, thân thiện và dễ sử dụng.

 Giới thiệu

EventHub mang đến trải nghiệm khám phá sự kiện thuận tiện, cho phép người dùng xem các sự kiện sắp diễn ra, tìm hiểu thông tin chi tiết, lưu sự kiện yêu thích và quản lý hồ sơ cá nhân.

Chức năng chính

- Explore Events: Khám phá các sự kiện nổi bật và sắp diễn ra.
- Event Categories: Phân loại sự kiện như Sports, Music, Food, Art.
- Search Events: Tìm kiếm sự kiện.
- Event Details: Xem thông tin chi tiết của sự kiện.
- Saved Events: Lưu và quản lý sự kiện yêu thích.
- Events Management: Theo dõi sự kiện sắp diễn ra và sự kiện đã qua.
- Map: Hỗ trợ giao diện bản đồ và định vị.
- User Profile: Xem và chỉnh sửa thông tin cá nhân.
- Profile Avatar: Chọn ảnh đại diện từ thư viện điện thoại.
- Interests: Quản lý sở thích cá nhân.

 Công nghệ sử dụng

Công nghệ| Vai trò
React Native| Xây dựng giao diện mobile
Expo SDK 58| Môi trường phát triển
TypeScript| Ngôn ngữ lập trình
Expo Router| Điều hướng màn hình
React Context API| Quản lý trạng thái ứng dụng
React Native Maps| Bản đồ
Expo Location| Định vị
Expo Image Picker| Chọn ảnh đại diện
Ionicons| Bộ biểu tượng
Expo Linear Gradient| Hiệu ứng màu

📂 Cấu trúc dự án

Appfigma/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── home.tsx
│   ├── events.tsx
│   ├── map.tsx
│   ├── profile.tsx
│   └── ...
├── src/
│   ├── components/
│   │   ├── UI.tsx
│   │   └── Artwork.tsx
│   ├── context/
│   │   └── AppContext.tsx
│   ├── data/
│   │   └── events.ts
│   └── theme/
├── assets/
├── package.json
└── tsconfig.json

🚀 Cài đặt và chạy dự án

1. Clone repository

git clone https://github.com/NgocNguyen5/LTDD2.git

2. Di chuyển vào thư mục dự án

cd LTDD2/Figma/Appfigma

3. Cài đặt dependencies

npm install

4. Khởi chạy ứng dụng

npx expo start

5. Chạy trên điện thoại

- Cài đặt ứng dụng Expo Go.
- Kết nối điện thoại và máy tính cùng mạng Wi-Fi.
- Quét mã QR hiển thị trong terminal bằng Expo Go.

📌 Kiểm tra TypeScript

npx tsc --noEmit

👩‍💻 Developer

NgocNguyen5

GitHub: https://github.com/NgocNguyen5

📄 License

This project is developed for learning and educational purposes.
