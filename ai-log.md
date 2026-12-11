# Nhật ký làm việc của AI

## 1. Yêu cầu đã nhận

Tôi nhận được đề bài yêu cầu phát hiện dữ liệu mockup bị đưa nhầm vào sản phẩm,
viết lại lời giao có phạm vi rõ, chạy ứng dụng, đối chiếu API và thử đặt phòng
từ từng phòng.

## 2. Những quan sát ban đầu

Màn [Rooms.jsx](/Quoc%20Binh%2012/AI-Driven/Session05/homework-session-05-bank/ex05/app/src/Rooms.jsx)
đang dùng hằng `ROOMS` với sáu tên phòng từ mockup:
Sao Mai, Hội Thảo Titan, Sáng Tạo, Điều Hành, Họp Nhanh và Tập Huấn.
Trong khi đó, [db.js](/Quoc%20Binh%2012/AI-Driven/Session05/homework-session-05-bank/ex05/app/server/db.js)
chỉ có ba phòng thật: Phòng Sen, Phòng Trúc và Phòng Mai.

Đây là xung đột dữ liệu: UI không lấy danh sách từ API, nên mở form đặt phòng
cũng không thể phản ánh chính xác dữ liệu thật.

## 3. Các thay đổi đã thực hiện

- Thay danh sách phòng hard-code bằng `fetch('/api/rooms')`.
- Loại các tên, sức chứa, ảnh và số lịch mẫu khỏi danh sách sản phẩm.
- Giữ luồng chỉ trong phạm vi: danh sách phòng và đặt phòng.
- Bổ sung nút quay lại danh sách.
- Đảm bảo form nhận `roomId` từ nút đã bấm và vẫn lấy danh sách phòng từ API.
- Thêm header `content-type: application/json` cho `POST /api/bookings`.
- Viết lại lời giao tại [request.md](/Quoc%20Binh%2012/AI-Driven/Session05/homework-session-05-bank/ex05/app/docs/request.md).
- Ghi kết quả kiểm thử tại [verification.md](/Quoc%20Binh%2012/AI-Driven/Session05/homework-session-05-bank/ex05/app/docs/verification.md).

## 4. Giải thích bằng lời của bản thân

Tôi không xem mockup như danh sách dữ liệu nguồn. Mockup chỉ được dùng làm
tham chiếu bố cục và tài liệu thiết kế. Khi mockup khác API, tôi lấy API làm
căn cứ đúng. Tôi đã kiểm tra từng phòng thay vì chỉ chạy build, đồng thời xác
nhận dropdown form chọn đúng phòng được bấm. Sau khi thử đặt Phòng Mai, tôi đã
kiểm tra API trả lịch mới và xóa lịch thử khỏi database để không để dữ liệu
kiểm thử làm bẩn kết quả.

## 5. Công cụ và lệnh đã dùng

- `npm install`
- `npm run server`
- `npm run dev`
- `npm run build`
- `curl.exe http://localhost:5191/api/rooms`
- `curl.exe http://localhost:5191/api/bookings`
- Kiểm thử trình duyệt bằng Playwright: tải danh sách, bấm từng nút đặt phòng,
  xác nhận dropdown và ghi lịch thử cho Phòng Mai.
