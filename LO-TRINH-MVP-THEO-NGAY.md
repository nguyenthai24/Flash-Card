# FlashCard – Lộ trình MVP theo ngày

## Mục tiêu và thời gian

- **Mục tiêu:** một người dùng đăng ký, đăng nhập, chọn Unit, học flashcard và xem lại tiến độ đã lưu sau khi đăng nhập lại.
- **Nhịp dự kiến:** 3–4 giờ/ngày, giả định 5 ngày/tuần, một người phát triển đã quen full-stack.
- **Ước tính:** 30 ngày làm việc, tương đương **90–120 giờ** hoặc khoảng **6 tuần lịch**. Dành thêm 4–6 ngày làm việc dự phòng (**12–24 giờ**, khoảng 1 tuần) cho lỗi tích hợp, nội dung và triển khai. Đây là ước tính, không phải cam kết; ước lượng lại sau tuần đầu.
- Ngày 1 là ngày bạn bắt đầu, không cố định theo lịch. Ngày nghỉ không tính là ngày làm việc. Nếu làm 6 ngày/tuần thì 30 ngày làm việc tương đương khoảng 5 tuần, chưa tính dự phòng.
- Mỗi ngày có **đầu việc** và **kết quả kiểm chứng**. Chỉ đánh dấu hoàn thành khi kiểm tra được kết quả; việc chưa xong chuyển sang ngày tiếp theo và cập nhật mốc, không bỏ qua kiểm thử.
- Dành khoảng 2–3 giờ triển khai và 30–60 phút kiểm thử, ghi lại lỗi hoặc quyết định. Sử dụng dữ liệu, ví dụ và hình ảnh tự tạo hoặc có quyền sử dụng.

## Phạm vi MVP

**Có:** đăng ký/đăng nhập email và mật khẩu, phiên đăng nhập an toàn, đăng xuất; danh sách/chi tiết Unit từ API; tối thiểu 5 Unit tự biên soạn, mỗi Unit 15 từ; học thẻ lật, nghe phát âm khi trình duyệt hỗ trợ, đánh dấu nhớ/chưa nhớ, tổng kết phiên; lưu kết quả và tiến độ theo tài khoản; dashboard hiển thị tiến độ thật; giao diện responsive và kiểm thử luồng chính.

**Để sau MVP:** xác minh email, quên mật khẩu, OAuth, onboarding, ôn ngắt quãng, tạo bộ thẻ cá nhân, gõ câu, ngữ pháp, từ điển, phát âm chuyên sâu, đọc/dịch, video, bạn bè, bảng xếp hạng, ý tưởng, Premium/thanh toán. Trang giới thiệu và `/workspace` hiện là UI mẫu; không giới thiệu các màn hình này như tính năng đã hoàn thành.

> Đây là MVP chạy thật để thử nghiệm, **chưa phải bản thương mại đầy đủ**. Trước khi mở rộng ra công khai cần đánh giá thêm bảo mật, pháp lý, theo dõi lỗi và vận hành. Giao diện tham khảo chỉ để học cấu trúc, không sao chép thương hiệu hoặc nội dung.

## Hiện trạng cần lưu ý

- Frontend đã có UI auth, landing, `/units` và `/workspace`; phần lớn dùng dữ liệu mẫu, chưa đồng bộ với backend.
- Backend đã có hạ tầng MongoDB/Mongoose, Redis, module users và một guard khung; **không mặc định coi các phần này là xác thực hoàn chỉnh**. Kiểm tra và tái sử dụng những phần phù hợp thay vì viết lại hoặc chọn thêm ORM không cần thiết.
- Lần kiểm tra trước, frontend build/type-check bị chặn bởi các module thiếu và lỗi cấu hình cũ. Kiểm tra lại trước khi sửa vì trạng thái dự án có thể thay đổi.
- [Roadmap tổng](./ROADMAP-CHECKLIST.md) bao quát nhiều tính năng hơn tài liệu này; khi hoàn thành từng mục chỉ đánh dấu những phần đã kiểm chứng.

## Tuần 1 – Nền tảng và hợp đồng dữ liệu

### Ngày 1 – Xác nhận baseline

- [ ] Chạy frontend/backend, lint, type-check/build và test hiện có; ghi lại lỗi, lệnh chạy và phụ thuộc môi trường.
- [ ] Kiểm tra cấu hình MongoDB/Redis, module users và guard hiện có; phân biệt phần thật với phần khung.
- **Kết quả:** có danh sách lỗi baseline và biết cách khởi động hai ứng dụng; chưa cần sửa hết trong ngày.

### Ngày 2 – Dọn lỗi build frontend

- [ ] Xử lý các import thiếu và lỗi TypeScript đang chặn build, kiểm tra nơi sử dụng trước khi sửa.
- [ ] Không xóa hay giả lập thành công các chức năng đang được dùng; ghi lại lỗi chưa xử lý.
- **Kết quả:** `tsc` frontend không còn lỗi, hoặc có danh sách blocker cụ thể để tiếp tục ngày 3.

### Ngày 3 – Chạy sạch nền tảng

- [ ] Hoàn tất các blocker còn lại; chạy build frontend/backend và test liên quan.
- [ ] Rà soát biến môi trường cần thiết, bổ sung ví dụ cấu hình không chứa secret.
- **Kết quả:** hai ứng dụng build được trong môi trường phát triển; ghi rõ dịch vụ bên ngoài cần chạy.

### Ngày 4 – Thiết kế MVP và API

- [ ] Chốt dữ liệu user, Unit, word, session và progress; quy tắc tính tiến độ và lưu đáp án.
- [ ] Thống nhất endpoint, mã lỗi, trạng thái loading/rỗng/lỗi và các route public/protected.
- [ ] Chọn cùng-origin hoặc cấu hình cross-origin cho cookie; xác định CSRF, CORS và cách refresh trước khi triển khai.
- **Kết quả:** tài liệu hợp đồng API ngắn và sơ đồ dữ liệu đủ để bắt tay làm mà không phụ thuộc dữ liệu mẫu.

### Ngày 5 – Khởi tạo dữ liệu học

- [ ] Thiết kế schema/index và seed tối thiểu 5 Unit × 15 từ tự biên soạn, kèm nghĩa, IPA và ví dụ.
- [ ] Chạy seed nhiều lần an toàn, không nhân bản dữ liệu; kiểm tra dữ liệu bằng truy vấn.
- **Kết quả:** có tối thiểu 75 từ trong database và seed chạy lại không làm tăng bản ghi trùng.

## Tuần 2 – Tài khoản và phiên

### Ngày 6 – Đăng ký backend

- [ ] Dùng module users phù hợp; thêm validation, chuẩn hóa email, unique index và hash mật khẩu.
- [ ] Tạo endpoint đăng ký; không trả hash hoặc dữ liệu nhạy cảm.
- **Kết quả:** đăng ký được tài khoản, email trùng và đầu vào không hợp lệ trả lỗi rõ ràng; có test.

### Ngày 7 – Đăng nhập và xác thực

- [ ] Xây login, kiểm tra mật khẩu và guard xác thực thực sự; không dùng guard khung như bảo mật.
- [ ] Thiết lập phiên bằng cookie `httpOnly`, `Secure` trong HTTPS, `SameSite` phù hợp với kiến trúc đã chọn.
- **Kết quả:** đăng nhập đúng tạo phiên; sai thông tin bị từ chối, endpoint bảo vệ chỉ truy cập được khi xác thực hợp lệ.

### Ngày 8 – Refresh, đăng xuất và bảo vệ phiên

- [ ] Thêm refresh có rotation/thu hồi, logout và endpoint lấy user hiện tại.
- [ ] Xử lý CSRF theo kiến trúc cookie, cấu hình CORS theo origin được phép và rate limit login/register.
- **Kết quả:** phiên được làm mới hợp lệ; logout thu hồi phiên, token cũ không tiếp tục dùng được; test cả các trường hợp lỗi.

### Ngày 9 – Nối giao diện auth

- [ ] Nối đăng ký/đăng nhập tới API, hiển thị loading và lỗi bằng tiếng Việt; không lưu token trong localStorage.
- [ ] Bảo vệ trang cần đăng nhập, xử lý redirect an toàn và trạng thái phiên hết hạn.
- **Kết quả:** từ giao diện đăng ký → đăng nhập → vào trang học → đăng xuất được; nhập sai thấy lỗi rõ.

### Ngày 10 – Kiểm tra vòng đời phiên

- [ ] Kiểm tra tải lại trang, refresh, nhiều tab, logout và truy cập trực tiếp URL bảo vệ.
- [ ] Viết test phù hợp và sửa lỗi tích hợp; không bật các nút OAuth/chức năng chưa hỗ trợ.
- **Kết quả:** một tài khoản có thể vào và rời phiên ổn định; truy cập sau logout bị từ chối.

## Tuần 3 – API Unit và trải nghiệm chọn bài

### Ngày 11 – Danh sách Unit backend

- [ ] Viết API danh sách khóa/Unit, thông tin cơ bản và lọc/tìm kiếm phù hợp; validate input.
- **Kết quả:** API trả đúng danh sách từ seed, lọc và trạng thái không có kết quả được test.

### Ngày 12 – Chi tiết Unit backend

- [ ] Viết API chi tiết Unit và từ vựng, xử lý ID không hợp lệ/không tồn tại.
- **Kết quả:** Unit tồn tại trả đúng từ và nghĩa; Unit không tồn tại trả 404; có test.

### Ngày 13 – Nối danh sách Unit

- [ ] Kết nối `/units` với API bằng client chung; bỏ phụ thuộc vào mảng mẫu cho luồng thật.
- [ ] Thiết kế loading, empty, lỗi và thử lại; giữ bố cục responsive.
- **Kết quả:** danh sách hiển thị seed thật, tìm kiếm hoạt động và lỗi API không giả thành dữ liệu rỗng.

### Ngày 14 – Nối chi tiết Unit

- [ ] Nối trang chi tiết, danh sách từ, breadcrumb và bắt đầu học; xử lý không tìm thấy.
- **Kết quả:** chọn một Unit trên danh sách mở đúng dữ liệu và vào được màn học.

### Ngày 15 – Kiểm tra dữ liệu và UI

- [ ] Rà soát nội dung 5 Unit, thứ tự, IPA, ví dụ và nghĩa; kiểm tra responsive/bàn phím.
- [ ] Test API và frontend cho dữ liệu rỗng, lỗi mạng và Unit sai.
- **Kết quả:** cả 5 Unit truy cập được trên desktop và mobile; không có đường dẫn mẫu gây hiểu nhầm.

## Tuần 4 – Phiên học flashcard

### Ngày 16 – Thiết kế phiên và trạng thái học

- [ ] Định nghĩa cách bắt đầu phiên, trạng thái từng thẻ, điều kiện hoàn thành và quy tắc tính kết quả.
- [ ] Chuẩn bị API lưu phiên có user sở hữu và validation cho ID Unit/thẻ.
- **Kết quả:** API tạo phiên chỉ cho user hợp lệ, không chấp nhận Unit không tồn tại; có test.

### Ngày 17 – Tương tác thẻ

- [ ] Nối dữ liệu Unit vào thẻ lật; điều khiển trước/sau, Space, phím mũi tên và nút nghe nếu trình duyệt hỗ trợ.
- [ ] Tránh chặn phím khi người dùng đang thao tác với input/nút; thông báo khi không phát được âm.
- **Kết quả:** học hết một Unit bằng chuột và bàn phím, không bị kẹt ở thẻ đầu/cuối.

### Ngày 18 – Đánh dấu và tổng kết

- [ ] Thêm lựa chọn nhớ/chưa nhớ, trạng thái từng thẻ và tổng kết sau phiên; cho học lại.
- [ ] Phân biệt vị trí thẻ với số thẻ đã hoàn thành; không báo hoàn thành khi chưa trả lời đủ.
- **Kết quả:** phiên 15 thẻ cho tổng số và số nhớ/chưa nhớ chính xác khi thử các trường hợp khác nhau.

### Ngày 19 – Lưu đáp án và hoàn tất phiên

- [ ] Nối API ghi đáp án và hoàn tất; ngăn lưu trùng khi gửi lại hoặc hoàn thành nhiều lần.
- [ ] Xử lý lỗi mạng, giữ trạng thái phù hợp và cho thử lại rõ ràng.
- **Kết quả:** hoàn tất một phiên và truy vấn lại đúng kết quả; user khác không xem/sửa được phiên.

### Ngày 20 – Test luồng học

- [ ] Test các trường hợp thẻ rỗng, hoàn tất, làm lại, refresh, lỗi lưu và điều hướng rời trang.
- [ ] Điều chỉnh mobile, trạng thái loading/disabled và thông báo.
- **Kết quả:** hoàn thành một Unit thật từ đầu tới cuối mà không mất hoặc nhân đôi kết quả.

## Tuần 5 – Tiến độ và dashboard thật

### Ngày 21 – Lưu và tổng hợp tiến độ

- [ ] Cập nhật progress theo quy tắc đã chốt, có unique index theo user/Unit.
- [ ] Đảm bảo cập nhật nhiều lần không làm kết quả tăng sai; test cô lập giữa các user.
- **Kết quả:** sau phiên, tiến độ trong database khớp kết quả đã lưu.

### Ngày 22 – API tiến độ

- [ ] Viết API tiến độ từng Unit và tổng quan cho user hiện tại; trả trạng thái chưa học khi chưa có dữ liệu.
- **Kết quả:** user mới và user đã học nhận dữ liệu đúng; không truy cập được tiến độ của người khác.

### Ngày 23 – Nối tiến độ Unit

- [ ] Hiển thị tiến độ trên danh sách và chi tiết Unit; cập nhật sau phiên học thành công.
- **Kết quả:** học xong một Unit, tải lại trang vẫn thấy số liệu thật nhất quán.

### Ngày 24 – Nối dashboard

- [ ] Hiển thị tên user, Unit đang học/tiếp tục và tổng quan tiến độ; thiết kế trạng thái user mới.
- [ ] Không hiển thị streak, XP hay số liệu mẫu như số liệu thật nếu chưa triển khai.
- **Kết quả:** dashboard của hai tài khoản khác nhau phản ánh đúng dữ liệu tương ứng.

### Ngày 25 – Kiểm tra end-to-end nội bộ

- [ ] Kiểm thử đăng ký → đăng nhập → chọn Unit → học → tổng kết → logout/login → xem tiến độ.
- [ ] Kiểm tra luồng lỗi, phiên hết hạn và kết nối database bị gián đoạn.
- **Kết quả:** luồng chính chạy lại được bằng test tự động hoặc checklist có kết quả rõ ràng; ghi lại và phân loại lỗi.

## Tuần 6 – Chất lượng và bàn giao MVP

### Ngày 26 – Sửa lỗi ưu tiên

- [ ] Sửa lỗi chặn luồng chính và lỗi tính toán dữ liệu từ ngày 25.
- [ ] Chạy lại test tương ứng và kiểm tra không phát sinh lỗi hồi quy.
- **Kết quả:** không còn lỗi mức chặn đối với phạm vi MVP.

### Ngày 27 – Bảo mật và khả năng truy cập

- [ ] Rà soát phân quyền theo user, validation, rate limit, cookie/CSRF, log và secret.
- [ ] Kiểm tra bàn phím, nhãn input, tương phản, focus và viewport 375/768/1280.
- **Kết quả:** checklist bảo mật/accessibility có kết quả, lỗi quan trọng được xử lý hoặc ghi rõ blocker.

### Ngày 28 – Build và kiểm thử hồi quy

- [ ] Chạy lint, type-check, build và test cho frontend/backend; xử lý lỗi liên quan.
- [ ] Kiểm tra test luồng chính với cơ sở dữ liệu kiểm thử riêng.
- **Kết quả:** các lệnh kiểm tra được ghi lại và chạy thành công; không dùng dữ liệu thật để test.

### Ngày 29 – Chuẩn bị triển khai thử nghiệm

- [ ] Cấu hình môi trường staging, HTTPS, MongoDB, secret, domain/CORS/cookie; không commit secret.
- [ ] Ghi hướng dẫn seed, backup/khôi phục và cách kiểm tra dịch vụ.
- **Kết quả:** có staging truy cập được và kiểm tra health; thông tin môi trường được lưu an toàn.

### Ngày 30 – Nghiệm thu MVP

- [ ] Chạy lại luồng chính trên staging bằng tài khoản thử, bao gồm logout/login và xem tiến độ.
- [ ] Ghi các vấn đề còn lại, giới hạn MVP, cách chạy và hướng phát triển tiếp theo.
- **Kết quả:** người dùng thử có thể tự học một Unit và xem tiến độ sau khi đăng nhập lại; có danh sách lỗi tồn đọng.

## Dự phòng và cách điều chỉnh

| Thời điểm | Mốc cần đạt | Nếu chưa đạt |
|---|---|---|
| Hết tuần 1 | Hai ứng dụng build được, có API contract và dữ liệu seed | Dùng dự phòng cho lỗi nền tảng; chưa bắt đầu tích hợp auth |
| Hết tuần 2 | Tài khoản và phiên chạy thật, có kiểm thử cơ bản | Ưu tiên sửa bảo mật/phiên trước khi nối tiến độ |
| Hết tuần 3 | Danh sách và chi tiết Unit lấy từ API | Cắt bớt lọc nâng cao, không cắt xử lý lỗi |
| Hết tuần 4 | Học và lưu một phiên thật | Hoãn tính năng phụ, giữ tính đúng và quyền sở hữu |
| Hết tuần 5 | Đăng nhập lại vẫn thấy tiến độ | Dùng dự phòng xử lý lưu trùng/lỗi tích hợp |
| Hết tuần 6 | Test, build và staging đạt tiêu chí MVP | Dời nghiệm thu, không gọi là hoàn thành nếu còn lỗi chặn |

Sau mỗi tuần, ghi **giờ thực tế, việc đã xong, blocker và số ngày lệch**. Nếu thường xuyên không đạt mục tiêu, chia nhỏ công việc của ngày tiếp theo và ước tính lại; không đánh dấu hoàn thành chỉ vì hết thời gian.
