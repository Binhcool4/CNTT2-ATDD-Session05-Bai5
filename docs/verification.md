# Kiểm chứng đặt phòng

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng đầu tiên | Phòng Sen (6 người) | Phòng Sen (6 người) | Màn danh sách và `GET /api/rooms` |
| 2 | Tên và sức chứa phòng thứ hai | Phòng Trúc (10 người) | Phòng Trúc (10 người) | Màn danh sách và `GET /api/rooms` |
| 3 | Tên và sức chứa phòng thứ ba | Phòng Mai (20 người) | Phòng Mai (20 người) | Màn danh sách và `GET /api/rooms` |
| 4 | Bấm đặt Phòng Sen | Form chọn Phòng Sen | Phòng Sen được chọn sẵn | Kiểm thử trên trình duyệt |
| 5 | Bấm đặt Phòng Trúc | Form chọn Phòng Trúc | Phòng Trúc được chọn sẵn | Kiểm thử trên trình duyệt |
| 6 | Bấm đặt Phòng Mai | Form chọn Phòng Mai; POST tạo lịch thành công | Phòng Mai được chọn sẵn; API ghi `roomId: 3` | Ảnh form và `GET /api/bookings` |

Luồng kiểm thử: tải danh sách, bấm "Đặt phòng này" cho từng phòng,
rồi xác nhận dropdown "Phòng" chọn đúng phòng tương ứng.

## Phần mockup không dựng

- Danh sách phòng mẫu trong mockup.
- Ảnh đại diện và ảnh phòng.
- Số lượng "lịch hôm nay".
- Các màn điều hướng "Lịch của tôi" và "Tổng quan".
- Dữ liệu người dùng tĩnh trong mockup.

## Bằng chứng

- [Mockup trước](../evidence/01-mockup-truoc.png)
- [GET /api/rooms](../evidence/02-api-rooms.png)
- [Danh sách sau sửa](../evidence/03-danh-sach-sau.png)
- [Chọn Phòng Sen](../evidence/04-chon-phong-sen.png)
- [Chọn Phòng Trúc](../evidence/05-chon-phong-truc.png)
- [Chọn Phòng Mai](../evidence/06-chon-phong-mai.png)
