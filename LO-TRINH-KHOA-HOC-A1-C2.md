# Lộ trình khóa học tiếng Anh A1–C2

## 1. Mục tiêu và cách tổ chức

Tài liệu này là khung chương trình nội dung để phát triển thành các khóa học trong Flash-Card. Sáu cấp độ A1, A2, B1, B2, C1 và C2 tương ứng với sáu `Course`; đây là lộ trình tham khảo theo CEFR, không phải cam kết rằng hoàn thành ứng dụng sẽ tự động đạt chứng chỉ hoặc trình độ tương ứng.

Mỗi khóa gồm 8 `Unit` theo chủ đề. Mỗi Unit đi qua bốn nhánh học:

1. **Từ vựng:** từ/cụm từ theo chủ đề, nghĩa, cách dùng, ví dụ và phát âm khi có dữ liệu.
2. **Ngữ pháp:** một nhóm cấu trúc, giải thích ngắn, ví dụ đúng/sai và bài tập áp dụng.
3. **Gõ câu:** nghe/đọc yêu cầu rồi tự gõ câu tiếng Anh; tăng dần từ chép câu đến diễn đạt lại và tự viết. Chấm không phân biệt hoa thường, bỏ khoảng trắng thừa; dấu câu và biến thể đáp án được cấu hình theo bài.
4. **Đọc và dịch:** đọc đoạn văn phù hợp cấp độ, hiểu ý chính/chi tiết, dịch Anh–Việt; ở cấp cao hơn có thêm dịch Việt–Anh, sắc thái, văn phong và giải thích lựa chọn dịch.

Cuối mỗi Unit có một bài ôn tích hợp bốn nhánh. Cuối mỗi khóa có bài đánh giá tổng hợp, gồm đọc hiểu, dùng từ/ngữ pháp trong ngữ cảnh, gõ câu và dịch. Kết quả nên cho biết kỹ năng mạnh/yếu thay vì chỉ trả một điểm tổng.

## 2. Cấu trúc dữ liệu và quan hệ

```text
Course (A1, A2, B1, B2, C1 hoặc C2)
└── Unit (chủ đề trong khóa, có thứ tự)
    └── Lesson (một hoạt động học thuộc một nhánh)
        ├── Vocabulary items (từ/cụm từ)
        ├── Grammar points và bài tập
        ├── Sentence exercises (câu mẫu/câu cần gõ)
        └── Reading passages và câu hỏi/dịch

User progress / answers: dữ liệu riêng theo user, tham chiếu Unit, Lesson
hoặc exercise; không lưu chung vào nội dung khóa học.
```

Trong MongoDB, mỗi cấp nội dung là một document trong collection riêng. `Unit.courseId` tham chiếu `Course._id`; `Lesson.unitId` tham chiếu `Unit._id`; `Sentence.lessonId` tham chiếu `Lesson._id`. Các document nội dung dùng chung giữa mọi học viên. Tiến độ và câu trả lời phải nằm ở collection riêng, có `userId` và ID nội dung cần ghi nhận.

Các schema hiện tại đã tạo nền tảng cho `Course → Unit → Lesson → Sentence`. `Course.level` đã dùng danh sách A1–C2; Unit và Lesson có thứ tự cùng trạng thái draft/published; Sentence có câu tiếng Anh và bản dịch tiếng Việt. API đọc hiện tại lấy lần lượt khóa học, Unit, Lesson và Sentence. Tuy vậy, các schema hiện có chưa mô hình hóa đầy đủ từ vựng, điểm ngữ pháp, bài đọc dài, câu hỏi, đáp án chấp nhận được hay tiến độ học. Vì vậy, lộ trình bên dưới là **kế hoạch nội dung**, không có nghĩa tất cả bài tập đã được triển khai trong backend.

## 3. Lộ trình theo cấp độ

### A1 — Nền tảng giao tiếp

**Đầu ra mong muốn:** hiểu và dùng câu rất ngắn về bản thân, nhu cầu quen thuộc và tình huống hằng ngày; đọc thông tin đơn giản.

1. **Chào hỏi và giới thiệu** — Từ: tên, quốc gia, nghề; Ngữ pháp: `be`, đại từ, câu hỏi `What/Where`; Gõ: giới thiệu tên và quê quán; Đọc–dịch: hồ sơ cá nhân ngắn.
2. **Gia đình và bạn bè** — Từ: thành viên, tuổi, tính cách cơ bản; Ngữ pháp: sở hữu (`my`, `'s`), `have/has`; Gõ: mô tả một người; Đọc–dịch: đoạn giới thiệu gia đình.
3. **Thói quen mỗi ngày** — Từ: hoạt động và giờ giấc; Ngữ pháp: hiện tại đơn, trạng từ tần suất; Gõ: viết lịch trình một ngày; Đọc–dịch: thời khóa biểu/ngày thường.
4. **Nhà cửa và đồ vật** — Từ: phòng, vật dụng, vị trí; Ngữ pháp: `there is/are`, giới từ nơi chốn, `this/that`; Gõ: mô tả căn phòng; Đọc–dịch: tin nhắn mô tả nhà.
5. **Đồ ăn và gọi món** — Từ: thực phẩm, đồ uống, khẩu phần; Ngữ pháp: danh từ đếm được/không đếm được, `some/any`, lời yêu cầu đơn giản; Gõ: gọi món; Đọc–dịch: thực đơn ngắn.
6. **Thành phố và đường đi** — Từ: địa điểm, phương tiện, chỉ đường; Ngữ pháp: mệnh lệnh, `can/can't`, giới từ chỉ hướng; Gõ: hỏi đường và chỉ đường; Đọc–dịch: bản đồ hoặc hướng dẫn ngắn.
7. **Mua sắm và quần áo** — Từ: màu sắc, kích cỡ, giá tiền; Ngữ pháp: `this/these`, tính từ, câu hỏi giá; Gõ: hỏi giá và chọn món; Đọc–dịch: hội thoại mua sắm.
8. **Thời tiết và kế hoạch gần** — Từ: thời tiết, ngày tháng, hoạt động cuối tuần; Ngữ pháp: hiện tại tiếp diễn cho việc đang xảy ra, `be going to` ở mức cơ bản; Gõ: rủ bạn và trả lời; Đọc–dịch: dự báo/thông báo ngắn.

### A2 — Giao tiếp thường nhật

**Đầu ra mong muốn:** xử lý trao đổi quen thuộc, kể trải nghiệm đơn giản, mô tả kế hoạch và hiểu văn bản ngắn có cấu trúc rõ.

1. **Kể về quá khứ** — Từ: hoạt động và mốc thời gian; Ngữ pháp: quá khứ đơn, động từ bất quy tắc thường gặp; Gõ: kể cuối tuần; Đọc–dịch: nhật ký ngắn.
2. **Du lịch và lưu trú** — Từ: đặt vé, khách sạn, hành lý; Ngữ pháp: câu hỏi lịch sự, `going to`, giới từ thời gian/nơi chốn; Gõ: đặt phòng và xác nhận lịch; Đọc–dịch: email xác nhận đặt chỗ.
3. **Sức khỏe và lời khuyên** — Từ: triệu chứng, cơ thể, thói quen khỏe mạnh; Ngữ pháp: `should/shouldn't`, `have to`; Gõ: mô tả triệu chứng và xin lời khuyên; Đọc–dịch: hướng dẫn chăm sóc sức khỏe phổ thông.
4. **Công việc và học tập** — Từ: nhiệm vụ, môn học, nơi làm việc; Ngữ pháp: so sánh hơn/nhất, trạng từ chỉ cách thức; Gõ: mô tả công việc hoặc lớp học; Đọc–dịch: hồ sơ/ngày làm việc.
5. **Trải nghiệm và sự kiện** — Từ: lễ hội, chuyến đi, trải nghiệm; Ngữ pháp: hiện tại hoàn thành nhập môn (`ever/never`, `just`); Gõ: hỏi–đáp về trải nghiệm; Đọc–dịch: bài đăng kể chuyến đi.
6. **Dịch vụ và vấn đề thường gặp** — Từ: giao hàng, sửa chữa, ngân hàng cơ bản; Ngữ pháp: yêu cầu lịch sự, `too/enough`; Gõ: báo vấn đề và yêu cầu hỗ trợ; Đọc–dịch: email khiếu nại đơn giản.
7. **Thiên nhiên và môi trường sống** — Từ: động vật, thời tiết cực đoan, tái chế; Ngữ pháp: `will` dự đoán/đề nghị, liên từ `because/so`; Gõ: nêu một vấn đề và giải pháp; Đọc–dịch: thông báo cộng đồng.
8. **Kể chuyện và ôn tập** — Từ: trình tự sự kiện, cảm xúc; Ngữ pháp: ôn quá khứ đơn/hiện tại hoàn thành, liên từ thời gian; Gõ: kể câu chuyện ngắn theo tranh; Đọc–dịch: truyện ngắn dễ.

### B1 — Tự chủ trong tình huống quen thuộc

**Đầu ra mong muốn:** duy trì hội thoại, kể trải nghiệm có trình tự, nêu ý kiến và hiểu nội dung chính của bài viết rõ ràng về chủ đề quen thuộc.

1. **Mục tiêu học tập và nghề nghiệp** — Từ: kỹ năng, trách nhiệm, mục tiêu; Ngữ pháp: tương lai, mệnh đề quan hệ cơ bản; Gõ: viết mục tiêu và kế hoạch; Đọc–dịch: hồ sơ nghề nghiệp.
2. **Du lịch độc lập và sự cố** — Từ: đổi lịch, thất lạc, hoàn tiền; Ngữ pháp: quá khứ tiếp diễn, quá khứ đơn đối chiếu; Gõ: giải thích sự cố theo trình tự; Đọc–dịch: trao đổi với hãng vận chuyển.
3. **Văn hóa và trải nghiệm** — Từ: phong tục, sự kiện, phản hồi; Ngữ pháp: hiện tại hoàn thành với `for/since`, `used to`; Gõ: so sánh cuộc sống trước và nay; Đọc–dịch: bài giới thiệu văn hóa.
4. **Sức khỏe và lối sống** — Từ: sức khỏe thể chất/tinh thần, thói quen; Ngữ pháp: động từ khuyết thiếu về lời khuyên/nghĩa vụ; Gõ: viết đề xuất thay đổi thói quen; Đọc–dịch: bài tư vấn phổ thông.
5. **Công nghệ trong đời sống** — Từ: thiết bị, ứng dụng, quyền riêng tư; Ngữ pháp: bị động hiện tại/quá khứ cơ bản; Gõ: mô tả cách dùng một ứng dụng; Đọc–dịch: hướng dẫn sử dụng.
6. **Môi trường và cộng đồng** — Từ: tài nguyên, giao thông, hành động cộng đồng; Ngữ pháp: câu điều kiện loại 1 và mệnh đề chỉ lý do/kết quả; Gõ: đề xuất giải pháp; Đọc–dịch: bài báo cộng đồng ngắn.
7. **Tin tức và quan điểm** — Từ: truyền thông, sự kiện, mức độ chắc chắn; Ngữ pháp: câu tường thuật cơ bản, `may/might`; Gõ: tóm tắt và nêu ý kiến; Đọc–dịch: bản tin ngắn.
8. **Truyện và trải nghiệm đáng nhớ** — Từ: cảm xúc, mô tả, chuyển ý; Ngữ pháp: phối hợp các thì quá khứ, liên từ kể chuyện; Gõ: viết câu chuyện nhiều đoạn ngắn; Đọc–dịch: truyện có tình tiết rõ.

### B2 — Sử dụng độc lập và lập luận

**Đầu ra mong muốn:** theo dõi nội dung phức tạp hơn, trao đổi tương đối trôi chảy, bảo vệ quan điểm và viết văn bản có lập luận.

1. **Giao tiếp và quan hệ xã hội** — Từ: sắc thái đồng ý/không đồng ý, thành ngữ thông dụng; Ngữ pháp: mệnh đề quan hệ mở rộng, câu chẻ nhập môn; Gõ: phản hồi ngoại giao; Đọc–dịch: bài bình luận xã hội.
2. **Học tập và phát triển nghề nghiệp** — Từ: tuyển dụng, năng lực, thành tích; Ngữ pháp: câu điều kiện loại 2/3, đảo ngữ cơ bản; Gõ: thư ứng tuyển và phỏng vấn mô phỏng; Đọc–dịch: tin tuyển dụng/phỏng vấn.
3. **Khoa học và đổi mới** — Từ: nghiên cứu, bằng chứng, đổi mới; Ngữ pháp: bị động nhiều thì, cấu trúc tường thuật; Gõ: giải thích một quy trình; Đọc–dịch: bài phổ biến khoa học.
4. **Truyền thông và thông tin sai lệch** — Từ: nguồn tin, thiên kiến, độ tin cậy; Ngữ pháp: động từ tường thuật và suy đoán; Gõ: đánh giá độ tin cậy của một thông tin; Đọc–dịch: hai nguồn có góc nhìn khác nhau.
5. **Xã hội và chính sách công** — Từ: dịch vụ công, bình đẳng, quy định; Ngữ pháp: danh hóa, mệnh đề nhượng bộ; Gõ: viết ý kiến có luận cứ; Đọc–dịch: bài phân tích chính sách phổ thông.
6. **Môi trường và lựa chọn tiêu dùng** — Từ: phát thải, chuỗi cung ứng, tiêu dùng; Ngữ pháp: điều kiện hỗn hợp nhập môn, liên kết lập luận; Gõ: đề xuất giải pháp có ưu/nhược; Đọc–dịch: báo cáo môi trường ngắn.
7. **Văn hóa và nghệ thuật** — Từ: đánh giá, phong cách, tiếp nhận; Ngữ pháp: mạo từ và lượng từ trong ngữ cảnh nâng cao; Gõ: viết bài đánh giá; Đọc–dịch: bài phê bình ngắn.
8. **Tranh luận và tổng hợp** — Từ: cụm từ lập luận và chuyển ý; Ngữ pháp: ôn cấu trúc phức, dấu câu trong câu dài; Gõ: bài luận nêu hai phía và kết luận; Đọc–dịch: tổng hợp nhiều đoạn có quan điểm khác nhau.

### C1 — Thành thạo học thuật và nghề nghiệp

**Đầu ra mong muốn:** hiểu văn bản dài, nhận ra hàm ý và thái độ; diễn đạt linh hoạt, có tổ chức trong học tập và công việc.

1. **Bản sắc, ngôn ngữ và xã hội** — Từ: bản sắc, cộng đồng, diễn ngôn; Ngữ pháp: cấu trúc nhấn mạnh và đảo ngữ; Gõ: lập luận về ngôn ngữ/xã hội; Đọc–dịch: bài tiểu luận xã hội.
2. **Tư duy phản biện và bằng chứng** — Từ: giả thuyết, giới hạn, độ tin cậy; Ngữ pháp: hedging, danh hóa và mệnh đề phức; Gõ: viết nhận định có mức độ chắc chắn phù hợp; Đọc–dịch: tóm tắt nghiên cứu.
3. **Lãnh đạo và giao tiếp nghề nghiệp** — Từ: đàm phán, ưu tiên, phản hồi; Ngữ pháp: cấu trúc lịch sự, hàm ý và câu điều kiện nâng cao; Gõ: email khó/tóm tắt cuộc họp; Đọc–dịch: tình huống công sở.
4. **Công nghệ, dữ liệu và đạo đức** — Từ: thuật toán, thiên lệch, trách nhiệm; Ngữ pháp: tham chiếu trong văn bản dài, liên kết mạch lạc; Gõ: lập luận theo tiêu chí; Đọc–dịch: bài phân tích công nghệ.
5. **Kinh tế và toàn cầu hóa** — Từ: thị trường, chuỗi cung ứng, tác động; Ngữ pháp: cấu trúc nhượng bộ và quan hệ nguyên nhân nhiều tầng; Gõ: tóm tắt báo cáo; Đọc–dịch: bài phân tích kinh tế phổ thông.
6. **Biến đổi khí hậu và chính sách** — Từ: thích ứng, giảm thiểu, đánh đổi; Ngữ pháp: cấu trúc bị động/phi cá nhân trong văn phong trang trọng; Gõ: khuyến nghị chính sách; Đọc–dịch: báo cáo và phần kết luận.
7. **Văn học và phong cách** — Từ: ẩn dụ, giọng kể, sắc thái; Ngữ pháp: lựa chọn cấu trúc theo hiệu ứng tu từ; Gõ: phân tích một đoạn văn; Đọc–dịch: văn xuôi giàu sắc thái, so sánh các lựa chọn dịch.
8. **Nghiên cứu và thuyết trình** — Từ: trình bày dữ liệu, phản biện, kết luận; Ngữ pháp: ôn tính mạch lạc và biến đổi cấu trúc; Gõ: abstract và phần trình bày ngắn; Đọc–dịch: tổng hợp nhiều nguồn có trích dẫn.

### C2 — Làm chủ sắc thái và diễn đạt

**Đầu ra mong muốn:** hiểu gần như mọi loại văn bản, xử lý sắc thái/ẩn ý, diễn đạt chính xác và điều chỉnh ngôn ngữ theo người nghe, mục đích và văn phong.

1. **Đăng ký, khẩu ngữ và hàm ý** — Từ: thành ngữ, lối nói giảm, hàm ý văn hóa; Ngữ pháp: cấu trúc tỉnh lược và khẩu ngữ; Gõ: viết lại cùng thông điệp cho nhiều đối tượng; Đọc–dịch: hội thoại có ẩn ý.
2. **Lập luận nhiều tầng** — Từ: phản biện, ngoại lệ, điều kiện giới hạn; Ngữ pháp: câu phức lồng nhau và liên kết lập luận; Gõ: phản biện một lập luận mà không bóp méo ý; Đọc–dịch: bài luận tranh luận dài.
3. **Tu từ và diễn ngôn công chúng** — Từ: thủ pháp thuyết phục, giọng điệu; Ngữ pháp: nhấn mạnh, đảo ngữ và cấu trúc song song; Gõ: viết hai phiên bản khác giọng; Đọc–dịch: diễn văn/bình luận tự biên soạn.
4. **Dịch thuật và tương đương ngữ dụng** — Từ: từ đa nghĩa, kết hợp từ, cách nói cố định; Ngữ pháp: chọn cấu trúc tự nhiên thay vì dịch từng chữ; Gõ: dịch Việt–Anh và giải thích lựa chọn; Đọc–dịch: đối chiếu nhiều bản dịch của cùng đoạn.
5. **Văn bản chuyên môn liên ngành** — Từ: thuật ngữ theo ngữ cảnh, cách diễn giải cho người không chuyên; Ngữ pháp: văn phong học thuật/chuyên môn; Gõ: chuyển báo cáo kỹ thuật thành bản tóm tắt dễ hiểu; Đọc–dịch: văn bản chuyên môn tự biên soạn.
6. **Văn học, châm biếm và giọng kể** — Từ: sắc thái, chơi chữ, liên văn bản; Ngữ pháp: cấu trúc phục vụ nhịp và giọng; Gõ: bắt chước một giọng văn với nội dung tự tạo; Đọc–dịch: trích đoạn nguyên bản do nhóm biên soạn.
7. **Đàm phán và xử lý bất đồng** — Từ: giảm nhẹ, nhượng bộ, chốt phương án; Ngữ pháp: điều chỉnh mức trực tiếp và lịch sự; Gõ: trả lời tình huống nhạy cảm theo vai trò; Đọc–dịch: biên bản/tình huống đàm phán.
8. **Capstone: tổng hợp và sáng tạo** — Từ: ôn theo lĩnh vực người học chọn; Ngữ pháp: lựa chọn phong cách có chủ đích; Gõ: bài tổng hợp và bảo vệ quan điểm; Đọc–dịch: tổng hợp nhiều thể loại, giải thích mất mát/được thêm trong dịch thuật.

## 4. Mẫu thiết kế một Unit

Ví dụ **A1 — Unit 3: Thói quen mỗi ngày**:

1. `Vocabulary`: 15–20 mục về hoạt động thường ngày và giờ giấc; có nghĩa, ví dụ, loại từ và phát âm nếu có.
2. `Grammar`: hiện tại đơn và trạng từ tần suất; giải thích, ví dụ, bài chọn đáp án.
3. `Typing`: 8–12 câu, từ gõ theo mẫu đến tự viết lịch trình; lưu các đáp án hợp lệ, không chỉ một chuỗi cứng.
4. `Reading`: một đoạn 80–120 từ; câu hỏi ý chính/chi tiết và 3–5 câu cần dịch.
5. `Review`: bài ngắn phối hợp từ vựng, ngữ pháp, gõ câu và đọc hiểu.

Độ dài và số lượng trên là mục tiêu biên soạn ban đầu, cần thử với người học rồi điều chỉnh. Với cấp cao hơn, không nên chỉ tăng số từ hoặc độ dài bài đọc; cần tăng độ trừu tượng, mật độ thông tin, sắc thái và mức tự chủ.

## 5. Quy tắc biên soạn và đánh giá

- Nội dung và ví dụ phải do dự án tự biên soạn hoặc có quyền sử dụng; không sao chép bài đọc, câu hỏi hay dữ liệu từ website/sách có bản quyền.
- Mỗi Unit có mục tiêu đo được, từ/cụm từ cốt lõi, một điểm ngữ pháp trọng tâm, bài luyện có đáp án và một bài ôn.
- Câu gõ cần phân biệt lỗi chính tả/ngữ pháp với khác biệt hợp lệ về dấu câu, viết hoa hoặc cách diễn đạt. Bài dịch nên chấp nhận nhiều đáp án tự nhiên khi phù hợp.
- Đọc hiểu cần kiểm tra ý chính, chi tiết, suy luận và thái độ theo cấp độ; không biến mọi bài đọc thành dịch từng từ.
- Chỉ chuyển nội dung từ `draft` sang `published` sau khi rà soát ngôn ngữ, đáp án, bản dịch, thứ tự và hiển thị trên giao diện.
- Bài đánh giá cuối cấp dùng nội dung mới cùng độ khó, không chỉ lặp lại nguyên câu của bài học.

## 6. Các phần backend cần bổ sung để hiện thực hóa lộ trình

1. **Mở rộng Lesson:** thêm loại bài (`vocabulary`, `grammar`, `typing`, `reading`, `translation`, `review`) và mục tiêu/thời lượng; mỗi lesson vẫn thuộc một Unit.
2. **Từ vựng:** collection riêng hoặc mô hình tương đương chứa từ/cụm từ, IPA, từ loại, nghĩa, ví dụ/audio và thứ tự trong lesson.
3. **Ngữ pháp:** collection điểm ngữ pháp và bài tập; mỗi bài có prompt, lựa chọn/đáp án, giải thích và thứ tự.
4. **Bài đọc:** lưu passage riêng, metadata cấp độ và các câu hỏi; không ép một bài đọc dài vào trường `Sentence.textEn`.
5. **Bài gõ/dịch:** lưu prompt, câu nguồn, một hoặc nhiều đáp án được chấp nhận, quy tắc chuẩn hóa và giải thích. `Sentence.textEn`/`translationVi` hiện phù hợp cho cặp câu song ngữ/câu mẫu, nhưng chưa đủ để chấm bài linh hoạt.
6. **Tiến độ:** collection riêng gắn `userId` với lesson/exercise, trạng thái hoàn thành, câu trả lời, số lần thử và thời điểm học; tuyệt đối không sửa document nội dung dùng chung để ghi tiến độ cá nhân.
7. **API:** đọc course → units → lessons → nội dung lesson; API gửi câu trả lời/chấm điểm và lấy tiến độ chỉ thêm sau khi hợp đồng dữ liệu cùng quy tắc chấm đã được chốt.

Nên triển khai theo lát cắt nhỏ: hoàn thiện một Unit A1 với đủ bốn nhánh và bài ôn, chạy thử API/giao diện/đánh giá, rồi mới nhân mẫu sang các Unit còn lại và nâng cấp độ. Cách này kiểm chứng được cấu trúc dữ liệu trước khi biên soạn hàng trăm bài.
