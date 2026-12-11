# Lời giao mới

```text
Dựng màn "Phòng họp" và luồng đặt phòng cho dự án ex05/app.

1. Màn và tài liệu: bám giao diện chung của docs/design/phong-hop-v2.png,
   nhưng không tự thêm tính năng hoặc dữ liệu mô phỏng chỉ có trong mockup.
2. Phạm vi: chỉ dựng danh sách phòng và nút "Đặt phòng này"; khi bấm nút,
   mở form đặt phòng và chọn sẵn đúng phòng vừa bấm.
3. Nguồn dữ liệu: danh sách phòng, tên phòng và sức chứa phải lấy trực tiếp
   từ GET /api/rooms; thao tác đặt phòng phải gọi POST /api/bookings.
4. Khi tài liệu mockup mâu thuẫn dữ liệu API, dữ liệu API là nguồn đúng.
   Không dùng tên phòng, ảnh, số lịch hôm nay hoặc dữ liệu mẫu khác làm dữ liệu sản phẩm.

Sau khi hoàn thành, liệt kê rõ các phần mockup không được dựng trong phạm vi.
Chạy ứng dụng và thử đặt phòng từ từng phòng có trong GET /api/rooms.
Không chỉ báo build thành công thay cho kiểm thử.
```
