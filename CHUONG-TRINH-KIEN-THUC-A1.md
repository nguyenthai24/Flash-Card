# Chương trình kiến thức tiếng Anh A1

## 1. Phạm vi và nguyên tắc thiết kế

Đây là bản đặc tả nội dung A1 để phát triển khóa học Flash-Card. Chương trình diễn giải các mô tả năng lực A1 của CEFR thành một lộ trình tiếng Anh thực hành cho người học Việt Nam; đây **không phải giáo trình chính thức của CEFR**, không thay thế việc đánh giá chuẩn hóa và không cam kết người hoàn thành khóa sẽ đạt chứng chỉ A1.

CEFR mô tả người học A1 có thể hiểu và sử dụng cách diễn đạt quen thuộc hằng ngày, giới thiệu bản thân và người khác, hỏi/trả lời thông tin cá nhân cơ bản, đồng thời tương tác đơn giản khi người đối thoại nói chậm, rõ và sẵn sàng hỗ trợ. Vì vậy, chương trình lấy **nhiệm vụ giao tiếp** làm trục chính; từ vựng và ngữ pháp là kiến thức để hoàn thành nhiệm vụ, còn gõ câu và đọc–dịch là các cách luyện/đánh giá kiến thức đó.

```text
Course A1
└── Unit theo nhiệm vụ/chủ đề
    ├── Từ và cụm từ cần dùng
    ├── Mẫu câu/ngữ pháp cần dùng
    ├── Luyện nhận biết và hiểu
    ├── Luyện tạo câu bằng cách gõ
    ├── Đọc ngắn, hiểu và dịch có chọn lọc
    └── Ôn tích hợp, dùng lại kiến thức cũ
```

**Không chia thành bốn chương trình kiến thức rời nhau.** Người học có thể chọn màn hình hoặc chế độ “luyện từ”, “luyện ngữ pháp”, “gõ câu”, “đọc–dịch”, nhưng các hoạt động phải lấy nội dung từ cùng Unit và cùng danh mục kiến thức A1.

### 1.1 Căn cứ CEFR và cách chuyển thành chương trình

CEFR A1 đặt trọng tâm vào giao tiếp đơn giản trong tình huống quen thuộc: người học hiểu và dùng cách diễn đạt cơ bản, trao đổi thông tin cá nhân cụ thể, và cần người đối thoại nói chậm/rõ hoặc hỗ trợ. Các thang mô tả kỹ năng bổ sung mục tiêu nhận biết thông tin quen thuộc khi nghe, đọc văn bản rất ngắn, tạo cụm/câu đơn giản và tương tác trong phạm vi nhu cầu gần gũi.

| Căn cứ năng lực A1 | Cách thể hiện trong khóa học |
|---|---|
| Hiểu lời nói chậm, rõ về thông tin và nhu cầu quen thuộc | Audio ngắn, câu hỏi/nghe gõ; hỗ trợ phát lại và transcript khi cần |
| Đọc tên, từ, câu và văn bản rất ngắn quen thuộc | Hồ sơ, lịch, biển báo, thực đơn, tin nhắn và câu hỏi tìm thông tin |
| Trao đổi thông tin cá nhân bằng câu hỏi/trả lời đơn giản | Hội thoại mẫu, khung câu, rồi thay thông tin của người học |
| Tạo cụm từ và câu đơn giản về người, nơi chốn, sinh hoạt | Gõ câu có mẫu → gợi ý → viết câu có giới hạn |
| Dùng vốn từ và cấu trúc cơ bản trong tình huống cụ thể | Dạy từ/cụm và ngữ pháp bên trong cùng chủ đề, tái sử dụng qua các Unit |

Đây là ánh xạ sư phạm của sản phẩm, không phải bảng phân cấp chính thức của CEFR. “Gõ câu” là phương thức luyện chính tả và tạo câu, không phải một kỹ năng CEFR độc lập; “dịch” là hoạt động hỗ trợ kiểm tra hiểu nghĩa, không thay thế mục tiêu đọc hiểu. Các Unit vẫn cần gắn với nhiệm vụ giao tiếp và tái sử dụng kiến thức ở nhiều dạng hoạt động.

**Giới hạn quan trọng:** CEFR không quy định một danh sách từ A1 bắt buộc, số từ cố định, thứ tự dạy ngữ pháp hay số Unit. Vì vậy, “đầy đủ A1” trong tài liệu này nghĩa là một phạm vi chương trình thực hành có căn cứ, bao phủ các nhiệm vụ và chủ đề nền tảng đã chọn; danh sách từ và cấu trúc là danh mục biên soạn cần được rà soát/thử nghiệm, không phải danh sách chứng nhận chính thức.

`backend/src/seeds/data/typing-a1.txt` hiện chứa seed cho **nhánh luyện gõ câu** ở 12 Unit, mỗi Unit có 3 Lesson và mỗi Lesson có 10 câu. Đây là nội dung câu luyện mới, không phải toàn bộ chương trình A1; file chưa chứa danh mục từ vựng riêng, điểm ngữ pháp hay bài đọc. Các nhánh khác cần được thiết kế bằng cấu trúc dữ liệu phù hợp thay vì dồn toàn bộ khóa vào file gõ câu.

## 2. Đầu ra cuối khóa A1

Sau khóa, người học hướng tới khả năng:

- Hiểu câu và cụm từ quen thuộc về bản thân, gia đình, nơi ở, đồ dùng, thời gian, hoạt động hằng ngày và nhu cầu thiết yếu khi thông tin được diễn đạt chậm, rõ.
- Hỏi và trả lời câu hỏi ngắn về tên, nơi sống, người quen, đồ vật, thời gian, giá cả, sở thích và lịch sinh hoạt.
- Tạo câu đơn và đoạn rất ngắn bằng các cấu trúc đã học; điền biểu mẫu đơn giản, viết/gõ tin nhắn ngắn hoặc mô tả thông tin cá nhân.
- Đọc biển báo, nhãn, thực đơn, lịch, tin nhắn và đoạn văn ngắn có từ quen thuộc; tìm thông tin trực tiếp được nêu.
- Dịch các câu/cụm ngắn trong phạm vi đã học để thể hiện hiểu nghĩa; chưa yêu cầu dịch tự do văn bản dài hoặc giữ sắc thái văn chương.
- Đánh vần tên/từ quen thuộc, nhận biết số, ngày tháng và một số khác biệt phát âm cơ bản có ảnh hưởng đến hiểu nghĩa.

Đây là mục tiêu thiết kế để có thể kiểm tra, không phải khẳng định mọi người học sẽ đạt cùng tốc độ. Tốc độ hoàn thành phụ thuộc nền tảng, thời lượng và mức hỗ trợ.

## 3. Cách quản lý kiến thức để không lệch giữa các nhánh

### 3.1 Mỗi Unit có một “gói kiến thức”

Mỗi mục nội dung nên có mã ổn định và có thể được dùng trong nhiều hoạt động:

```text
Unit A1-U03: Daily routine
  vocab: get-up, have-breakfast, go-to-work, usually, at-seven
  grammar: present-simple-routine, frequency-adverbs, third-person-s
  functions: describe-routine, ask-about-time
  typing exercises: tham chiếu các mã vocab/grammar ở trên
  reading passage: tham chiếu vocab/grammar và có thể đánh dấu từ mới
```

Một bài gõ hoặc bài đọc không chỉ có `lessonId`; khi cần kiểm soát tiến trình, nó còn nên khai báo các `knowledgeItemIds` mà bài đó luyện. Nhờ vậy hệ thống có thể:

- Không đưa cấu trúc chưa giới thiệu vào bài luyện bắt buộc.
- Tái sử dụng một từ/cấu trúc trong nhiều Unit để ôn cách quãng.
- Cho người học chọn chế độ luyện mà vẫn giữ đúng phạm vi kiến thức.
- Hiển thị lý do một câu sai (từ vựng, dạng động từ, trật tự từ…) thay vì chỉ báo sai chung chung.

### 3.2 Trạng thái xuất hiện của kiến thức

Khi biên soạn, đánh dấu từ/cấu trúc ở một trong ba mức:

- **Đã học:** được dạy rõ; có thể kiểm tra độc lập.
- **Ôn lại:** đã học ở Unit trước; được dùng lại trong câu và bài đọc.
- **Gặp có hỗ trợ:** có thể xuất hiện tối đa một lượng nhỏ trong văn bản, được chú giải và không bị chấm như kiến thức bắt buộc chưa dạy.

Đây là quy tắc biên soạn nội bộ, không phải ngưỡng CEFR. Không cần cấm tuyệt đối mọi từ mới trong bài đọc; cần tránh khiến từ/cấu trúc mới trở thành rào cản hiểu bài hoặc mục tiêu chấm bất ngờ.

### 3.3 Phân biệt nội dung học và dữ liệu người học

Nội dung Course/Unit/Lesson/ví dụ dùng chung. Câu trả lời, số lần thử, điểm và tiến độ của một cá nhân phải nằm ở dữ liệu riêng gắn `userId` cùng ID bài tập/kiến thức; không sửa nội dung dùng chung để lưu kết quả cá nhân.

## 4. Trình tự kiến thức ngữ pháp A1

Trình tự dưới đây là gợi ý triển khai từ dễ đến khó; một số điểm cần quay lại nhiều lần trong ngữ cảnh mới.

### 4.1 Câu và trật tự từ

- Câu khẳng định cơ bản: chủ ngữ + động từ + bổ ngữ/tân ngữ.
- Câu phủ định với `be`, `do/does` ở hiện tại đơn, `can`.
- Câu hỏi Yes/No và câu trả lời ngắn.
- Câu hỏi Wh- cơ bản: `what`, `who`, `where`, `when`, `how`, `how old`, `how much`.
- Đại từ chủ ngữ `I/you/he/she/it/we/they`; tân ngữ `me/him/her/us/them` ở mức nhận biết và mẫu quen thuộc.
- Trật tự từ trong cụm danh từ đơn giản: mạo từ/từ hạn định + tính từ + danh từ.
- Viết hoa đầu câu, tên riêng và chữ `I`; dấu chấm, dấu hỏi, dấu phẩy trong liệt kê đơn giản.

### 4.2 `Be`, đại từ và thông tin cá nhân

- `am/is/are` khẳng định, phủ định, câu hỏi và dạng rút gọn thường gặp.
- Đại từ nhân xưng và tính từ sở hữu `my/your/his/her/its/our/their`.
- `a/an` với danh từ số ít đếm được; `the` trong tình huống cụ thể quen thuộc.
- Tính từ chỉ quốc tịch/nghề nghiệp trong mẫu câu cơ bản; nhận biết viết hoa quốc tịch/tên ngôn ngữ.
- `this/that/these/those` ở mức dùng với đồ vật gần/xa.

### 4.3 Danh từ, số lượng và vị trí

- Danh từ số ít/số nhiều; một số dạng số nhiều thông dụng và bất quy tắc quen thuộc.
- Danh từ đếm được/không đếm được thường gặp.
- `some/any` trong các mẫu câu cơ bản; `a lot of`, `much/many` ở mức nhận biết và dùng trong câu mẫu.
- `there is/there are`, phủ định và câu hỏi cơ bản.
- Giới từ nơi chốn: `in`, `on`, `under`, `next to`, `behind`, `in front of`, `between`.
- Giới từ thời gian cơ bản: `at` giờ, `on` ngày, `in` tháng/mùa/buổi trong các mẫu quen thuộc.

### 4.4 Hiện tại và thói quen

- Hiện tại đơn với `I/you/we/they`; dạng `he/she/it` và đuôi `-s/-es`.
- Trợ động từ `do/does` trong phủ định và câu hỏi; câu trả lời ngắn.
- Trạng từ tần suất `always`, `usually`, `often`, `sometimes`, `never`; vị trí cơ bản trong câu.
- Động từ trạng thái quen thuộc: `like`, `want`, `need`, `know`, `have`.
- Hiện tại tiếp diễn cho hành động đang diễn ra và mô tả hình ảnh; phân biệt bước đầu với thói quen hiện tại đơn.

### 4.5 Khả năng, yêu cầu và dự định gần

- `can/can't` cho khả năng và yêu cầu đơn giản.
- Mệnh lệnh khẳng định/phủ định trong hướng dẫn ngắn.
- Cấu trúc lịch sự theo cụm: `Can I ...?`, `Can you ...?`, `I'd like ...`.
- `would like` trong gọi món/mua hàng, nhận biết dạng rút gọn.
- `be going to` để nói kế hoạch gần trong một số Unit cuối; đây là phần mở rộng A1, không cần đặt làm điều kiện cho Unit đầu.

### 4.6 Quá khứ nhập môn — phần làm quen cuối khóa

- `was/were` trong câu khẳng định, phủ định, câu hỏi ngắn về trạng thái/vị trí trước đây.
- Một số động từ quá khứ rất thông dụng trong cụm cố định và bài kể chuyện có hỗ trợ (`went`, `had`, `saw`).
- Chưa yêu cầu toàn bộ hệ thống quá khứ đơn hoặc kể chuyện dài; mở rộng có hệ thống ở A2.

### 4.7 Tính từ, so sánh và liên kết

- Tính từ phổ biến về tuổi, màu sắc, kích thước, cảm xúc, chất lượng; vị trí trước danh từ hoặc sau `be`.
- Sở hữu với `'s` trong cụm quen thuộc.
- So sánh hơn/nhất chỉ ở mức cụm câu rất cơ bản nếu cần; có thể dời phần trình bày quy tắc đầy đủ sang A2.
- Liên từ `and`, `but`, `or`, `because` để nối ý đơn giản.
- `too`/`very` trong cụm thông dụng, không đặt mục tiêu sử dụng nhiều cấu trúc phức.

## 5. Danh mục từ vựng theo chủ đề và chức năng

Không ấn định một tổng số từ tuyệt đối cho A1. Chọn từ theo **mức hữu ích trong nhiệm vụ**, tần suất trong tiếng Anh thông dụng, khả năng kết hợp thành cụm và khả năng tái sử dụng qua nhiều Unit. Dạy cụm từ và mẫu câu cùng với từ đơn; không đánh giá năng lực chỉ bằng số thẻ đã ghi nhớ.

### 5.1 Nhóm chủ đề bắt buộc

- **Thông tin cá nhân:** tên, họ, đánh vần, tuổi, quốc gia, thành phố, ngôn ngữ, nghề, email/địa chỉ ở dạng phù hợp.
- **Gia đình và quan hệ:** thành viên gia đình, bạn bè, mô tả quan hệ và một số tính từ phổ biến.
- **Số, thời gian và lịch:** số đếm, số thứ tự thường gặp, tuổi, giá, số điện thoại; giờ, ngày trong tuần, tháng, ngày tháng, buổi trong ngày.
- **Đồ vật và lớp học:** đồ dùng cá nhân/lớp học, chỉ dẫn lớp học, màu sắc, hình dạng cơ bản.
- **Nhà cửa:** phòng, đồ nội thất, đồ dùng, vị trí và mô tả nơi ở.
- **Sinh hoạt hằng ngày:** thức dậy, ăn uống, học/làm, đi lại, nghỉ ngơi; giờ và tần suất.
- **Đồ ăn và thức uống:** món ăn, nguyên liệu quen thuộc, đồ uống, gọi món, khẩu phần và sở thích.
- **Địa điểm và giao thông:** địa điểm trong khu dân cư, phương tiện, hỏi/chỉ đường cơ bản.
- **Mua sắm và quần áo:** trang phục, kích cỡ, màu sắc, giá tiền, số lượng và yêu cầu đơn giản.
- **Thời tiết và mùa:** nóng/lạnh/mưa/nắng, nhiệt độ ở mức cơ bản, trang phục liên quan.
- **Sở thích và hoạt động thời gian rảnh:** thể thao, âm nhạc, hoạt động cuối tuần.
- **Cơ thể và sức khỏe thiết yếu:** bộ phận cơ thể cơ bản, cảm giác không khỏe và yêu cầu trợ giúp đơn giản.
- **Từ chức năng:** đại từ, mạo từ/từ hạn định, giới từ, từ để hỏi, số lượng, liên từ và cụm xã giao.

### 5.2 Cụm giao tiếp cần dạy như một đơn vị

- Chào hỏi, cảm ơn, xin lỗi, tạm biệt và xin nhắc lại.
- Giới thiệu tên và hỏi tên/ngôn ngữ/nơi ở.
- Đánh vần, hỏi cách viết và xác nhận thông tin.
- Hỏi giờ/ngày, lịch học/làm và lịch hẹn đơn giản.
- Hỏi vị trí, hỏi đường và hiểu chỉ dẫn ngắn.
- Gọi món, nói sở thích, yêu cầu hóa đơn hoặc hỏi giá.
- Nói mình có/không có thứ gì, thích/không thích thứ gì, làm được/không làm được gì.
- Yêu cầu lặp lại/nói chậm: các cụm như “Could you repeat that, please?” có thể dạy theo cụm dù ngữ pháp chưa phân tích sâu.
- Nói lời chúc và phản hồi ngắn trong giao tiếp quen thuộc.

Mọi cụm tiếng Anh trong sản phẩm cần được nhóm biên soạn kiểm tra ngữ cảnh, tính tự nhiên và bản dịch; các cụm ví dụ trong tài liệu là gợi ý nội dung, không phải bộ đáp án đóng.

## 6. Phát âm và chính tả cần lồng ghép

A1 không cần học toàn bộ ngữ âm học. Lồng ghép các mục sau vào từ và câu thật:

- Tên chữ cái và đánh vần tên/từ/email ở mức phù hợp; chú ý phân biệt tên chữ với âm trong từ.
- Âm đầu/cuối có thể làm đổi nghĩa; luyện nghe–nhận biết và phát âm từ mục tiêu, không bắt đầu bằng bảng ký hiệu dài.
- Đuôi số nhiều `-s/-es` và đuôi `-s` ngôi thứ ba ở mức nghe/nói nhận biết.
- Dạng rút gọn thường gặp của `be`, `do` và `would like`.
- Trọng âm từ trong từ vựng mục tiêu; nhịp câu đơn giản và ngữ điệu câu hỏi.
- Phân biệt các cặp âm khó với người Việt chỉ khi chúng xuất hiện trong mục tiêu từ vựng; cung cấp audio mẫu đáng tin cậy khi triển khai.

Không chấm người học theo giọng bản ngữ. Mục tiêu là dễ hiểu, phân biệt được từ cần học và xử lý được tình huống giao tiếp A1.

## 7. Lộ trình 12 Unit tích hợp

Mỗi Unit nên có khoảng 3–5 Lesson ngắn thuộc các nhánh học, thay vì một Lesson khổng lồ. Thứ tự các nhánh có thể linh hoạt, nhưng bài tạo câu và bài đọc bắt buộc phải có từ/cấu trúc đã dạy hoặc chú giải phần mới.

### Unit 1 — Chào hỏi và thông tin cá nhân

- **Giao tiếp:** chào, tạm biệt, giới thiệu tên, hỏi tên và thông tin cơ bản.
- **Từ/cụm:** chào hỏi, tên/họ, quốc gia, thành phố, ngôn ngữ, nghề, đánh vần, đại từ và chức danh phổ biến.
- **Ngữ pháp:** đại từ chủ ngữ; `be` khẳng định/phủ định/câu hỏi; `what/where`; chữ hoa tên riêng và `I`.
- **Gõ:** điền tên vào hồ sơ mẫu; gõ câu giới thiệu theo mẫu rồi thay dữ liệu cá nhân.
- **Đọc:** hồ sơ 3–5 câu hoặc thẻ thành viên; tìm tên, quốc gia, nghề; dịch câu đơn giản.
- **Ràng buộc:** chưa đưa hiện tại đơn với động từ thường làm mục tiêu chấm.

### Unit 2 — Số, tuổi, thời gian và lớp học

- **Giao tiếp:** hỏi tuổi, số điện thoại, giờ; hiểu chỉ dẫn lớp học.
- **Từ/cụm:** số, tuổi, giờ, ngày trong tuần, đồ dùng học tập, chỉ dẫn lớp học.
- **Ngữ pháp:** `be` số ít/số nhiều; câu hỏi `how old/what time`; mạo từ `a/an`; danh từ số ít và số nhiều thường gặp.
- **Gõ:** số và giờ; câu hỏi/trả lời tuổi, lịch học; câu mệnh lệnh đơn giản.
- **Đọc:** thời khóa biểu, lịch, ghi chú lớp học; tìm đúng thông tin trực tiếp.
- **Ôn:** hồ sơ cá nhân Unit 1; không thêm quá nhiều động từ thường mới.

### Unit 3 — Gia đình và bạn bè

- **Giao tiếp:** nói ai là ai, mô tả gia đình và một người quen.
- **Từ/cụm:** thành viên gia đình, quan hệ, tuổi, tính từ cơ bản về người.
- **Ngữ pháp:** tính từ sở hữu; `'s` sở hữu; `have/has` trong mẫu cơ bản; tính từ sau `be`.
- **Gõ:** 3–5 câu giới thiệu gia đình; hỏi và trả lời ai là người trong ảnh.
- **Đọc:** hồ sơ gia đình ngắn có bảng tên/tuổi; dịch một số câu.
- **Ôn:** đại từ và `be`; phân biệt `he/she/they` trong ngữ cảnh.

### Unit 4 — Đồ vật, màu sắc và mô tả

- **Giao tiếp:** hỏi “đây là gì?”, mô tả đồ vật và nói đồ vật ở đâu.
- **Từ/cụm:** lớp học, đồ dùng cá nhân, màu sắc, kích thước và vị trí.
- **Ngữ pháp:** `this/that/these/those`; tính từ + danh từ; `it/they`; `it is/they are`; giới từ `in/on/under/next to`.
- **Gõ:** mô tả vật trong ảnh; ghép từ thành cụm danh từ/câu vị trí.
- **Đọc:** nhãn, danh sách đồ thất lạc hoặc mô tả phòng ngắn.
- **Ôn:** số ít/số nhiều, mạo từ và `be`.

### Unit 5 — Nhà cửa và nơi ở

- **Giao tiếp:** mô tả nhà/phòng, hỏi nhà có gì và vị trí đồ vật.
- **Từ/cụm:** loại nhà, phòng, nội thất, địa chỉ ở mức đơn giản.
- **Ngữ pháp:** `there is/there are`; câu phủ định/câu hỏi; `some` trong câu khẳng định ở ngữ cảnh phù hợp; giới từ nơi chốn.
- **Gõ:** mô tả phòng 4–6 câu từ sơ đồ; câu hỏi và câu trả lời về nơi ở.
- **Đọc:** quảng cáo phòng/đoạn mô tả nơi ở ngắn; dò số phòng, đồ dùng, vị trí.
- **Ôn:** số nhiều, `this/that`, giới từ.

### Unit 6 — Thói quen hằng ngày

- **Giao tiếp:** nói lịch sinh hoạt, hỏi người khác thường làm gì và khi nào.
- **Từ/cụm:** thức dậy, ăn, đi học/làm, về nhà, ngủ; giờ và buổi trong ngày.
- **Ngữ pháp:** hiện tại đơn khẳng định; `do/does` trong câu hỏi/phủ định; ngôi thứ ba `-s/-es`; trạng từ tần suất.
- **Gõ:** điền động từ, sửa lỗi ngôi thứ ba; tự viết lịch trình một ngày.
- **Đọc:** lịch/ngày thường của một người; tìm hoạt động và thời gian.
- **Ôn:** từ thời gian Unit 2; câu hỏi Wh- và câu trả lời ngắn.

### Unit 7 — Đồ ăn, thức uống và gọi món

- **Giao tiếp:** nói thích/không thích, gọi món, yêu cầu đơn giản.
- **Từ/cụm:** bữa ăn, món ăn, đồ uống, khẩu phần và cụm gọi món.
- **Ngữ pháp:** `like/don't like`; danh từ đếm được/không đếm được thông dụng; `some/any` trong mẫu cơ bản; `would like` như cụm chức năng.
- **Gõ:** chọn/gõ món theo thực đơn; hội thoại ngắn khách–nhân viên.
- **Đọc:** thực đơn/đơn gọi món ngắn; tìm giá, món và lựa chọn.
- **Ôn:** số lượng, câu hỏi giá ở mức nhận biết; không yêu cầu phân tích chi tiết các lượng từ.

### Unit 8 — Địa điểm và đường đi

- **Giao tiếp:** hỏi nơi chốn, hỏi đường và hiểu hướng dẫn ngắn.
- **Từ/cụm:** địa điểm trong khu phố, phương tiện, hướng cơ bản, cụm hỏi đường.
- **Ngữ pháp:** `where`; `there is/are`; mệnh lệnh; `can` trong yêu cầu đơn giản; giới từ/chỉ hướng thường gặp.
- **Gõ:** chỉ đường theo bản đồ đơn giản; sắp xếp chỉ dẫn thành trình tự.
- **Đọc:** bản đồ có nhãn, biển báo và chỉ dẫn ngắn.
- **Ôn:** giới từ vị trí và danh từ nơi chốn.

### Unit 9 — Mua sắm và quần áo

- **Giao tiếp:** hỏi giá/kích cỡ/màu sắc; chọn hoặc yêu cầu một món đồ.
- **Từ/cụm:** quần áo, màu sắc, kích cỡ, tiền và số lượng.
- **Ngữ pháp:** `this/these`; `how much`; tính từ; câu hỏi Yes/No; `can I ...?` và `I'd like ...` theo cụm.
- **Gõ:** hội thoại mua hàng; gõ giá/số lượng; chọn mô tả khớp hình.
- **Đọc:** bảng giá, hóa đơn ngắn, quảng cáo cửa hàng.
- **Ôn:** số, màu sắc, đồ vật và cụm lịch sự.

### Unit 10 — Sở thích và thời gian rảnh

- **Giao tiếp:** hỏi/nói hoạt động yêu thích và hoạt động cuối tuần.
- **Từ/cụm:** thể thao, âm nhạc, hoạt động giải trí và ngày trong tuần.
- **Ngữ pháp:** hiện tại đơn câu hỏi với `do/does`; `like + noun` và một số mẫu `like + -ing` nếu đã giới thiệu; `and/but`.
- **Gõ:** trao đổi sở thích; viết lịch cuối tuần 4–6 câu.
- **Đọc:** hồ sơ sở thích hoặc lời mời đơn giản; xác định ai thích hoạt động nào.
- **Ôn:** trạng từ tần suất, câu hỏi và phủ định hiện tại đơn.

### Unit 11 — Thời tiết, quần áo và kế hoạch

- **Giao tiếp:** mô tả thời tiết, nói kế hoạch gần và chọn hoạt động phù hợp.
- **Từ/cụm:** thời tiết/mùa, trang phục và hoạt động ngoài trời.
- **Ngữ pháp:** `it is` + tính từ thời tiết; hiện tại tiếp diễn cho hành động đang xảy ra (nếu đã có ngữ cảnh); `be going to` ở mức kế hoạch có hỗ trợ.
- **Gõ:** mô tả tranh thời tiết; viết kế hoạch ngắn từ lịch.
- **Đọc:** dự báo/thông báo ngắn; nối thông tin thời tiết với kế hoạch.
- **Ôn:** tính từ, ngày tháng và khác biệt ban đầu giữa thói quen với việc đang diễn ra.

### Unit 12 — Sức khỏe thiết yếu và ôn tích hợp

- **Giao tiếp:** nói cảm giác đơn giản, bộ phận cơ thể cơ bản và xin trợ giúp; tổng hợp tình huống quen thuộc.
- **Từ/cụm:** bộ phận cơ thể phổ biến, cảm giác không khỏe, yêu cầu trợ giúp; ôn từ các Unit trước.
- **Ngữ pháp:** `have/has`, `be`, `can/can't`; `should` chỉ ở mức cụm lời khuyên có hỗ trợ, không đặt làm trọng tâm ngữ pháp bắt buộc.
- **Gõ:** câu mô tả triệu chứng; hoàn thành các hội thoại A1 ngắn đã học.
- **Đọc:** ghi chú/hướng dẫn đơn giản và bài đọc tổng hợp mới, ngắn.
- **Bài cuối khóa:** hồ sơ cá nhân, đọc thông tin thực tế, trả lời/gõ câu, dùng từ-ngữ pháp trong ngữ cảnh.
- **Ôn mở rộng:** `was/were` và một vài động từ quá khứ trong bài kể có hỗ trợ; phần hệ thống hóa chuyển tiếp sang A2.

### 7.1 Danh sách từ/cụm từ hạt giống theo Unit

Đây là danh sách khởi tạo để biên soạn pilot, không phải toàn bộ từ vựng A1 hay danh sách chuẩn hóa bắt buộc. Mỗi mục cần được kiểm tra theo phương ngữ, ngữ cảnh và mức hữu ích; bổ sung các dạng từ/collocation cần thiết thay vì tạo thẻ dịch một-một máy móc.

| Unit | Từ/cụm từ khởi tạo |
|---|---|
| U1 — Giới thiệu | `hello`, `goodbye`, `please`, `thank you`, `sorry`, `name`, `first name`, `last name`, `country`, `city`, `language`, `student`, `teacher`, `I am ...`, `Where are you from?` |
| U2 — Số và lớp học | `zero`–`twenty` rồi mở rộng số cần dùng, `age`, `phone number`, `address`, `time`, `o'clock`, `Monday`–`Sunday`, `book`, `pen`, `pencil`, `open your book`, `listen`, `repeat` |
| U3 — Gia đình | `family`, `mother`, `father`, `parent`, `sister`, `brother`, `grandmother`, `grandfather`, `friend`, `husband`, `wife`, `child`, `children`, `my ...`, `This is my ...` |
| U4 — Đồ vật và màu sắc | `bag`, `phone`, `key`, `table`, `chair`, `door`, `window`, `red`, `blue`, `green`, `black`, `white`, `big`, `small`, `Where is the ...?` |
| U5 — Nhà cửa | `house`, `apartment`, `room`, `kitchen`, `bedroom`, `bathroom`, `living room`, `bed`, `desk`, `sofa`, `there is`, `there are`, `next to`, `in front of`, `behind` |
| U6 — Thói quen | `get up`, `have breakfast`, `go to school`, `go to work`, `start`, `finish`, `come home`, `have dinner`, `watch TV`, `read`, `sleep`, `in the morning`, `at seven`, `usually`, `sometimes` |
| U7 — Đồ ăn | `water`, `coffee`, `tea`, `milk`, `bread`, `rice`, `egg`, `chicken`, `fish`, `apple`, `banana`, `breakfast`, `lunch`, `dinner`, `I'd like ...` |
| U8 — Địa điểm và đường đi | `street`, `road`, `station`, `bus stop`, `school`, `shop`, `supermarket`, `hospital`, `bank`, `park`, `left`, `right`, `straight on`, `near`, `How do I get to ...?` |
| U9 — Mua sắm | `shirt`, `T-shirt`, `trousers`, `dress`, `shoes`, `size`, `small`, `medium`, `large`, `cheap`, `expensive`, `price`, `How much is it?`, `Can I try it on?` |
| U10 — Sở thích | `like`, `love`, `play`, `watch`, `listen to`, `music`, `sport`, `football`, `swimming`, `film`, `book`, `weekend`, `free time`, `What do you like?`, `I don't like ...` |
| U11 — Thời tiết | `sunny`, `rainy`, `cloudy`, `windy`, `hot`, `cold`, `warm`, `cool`, `weather`, `spring`, `summer`, `autumn/fall`, `winter`, `wear`, `It's ... today` |
| U12 — Sức khỏe và ôn | `head`, `stomach`, `tooth`, `hand`, `foot`, `tired`, `ill`, `sick`, `pain`, `doctor`, `help`, `I have a headache`, `I don't feel well`, `What's the matter?` |

Mỗi Unit cần chọn số lượng mục tiêu vừa với thời lượng thực tế. Có thể dạy thêm số, ngày tháng, đại từ, mạo từ, giới từ và động từ chức năng xuyên suốt nhiều Unit; không cần nhồi toàn bộ vào một danh sách chủ đề duy nhất.

### 7.2 Ma trận tiến trình và điều kiện dùng kiến thức

Ma trận này là hợp đồng biên soạn để các nhánh cùng đi theo một tiến trình. “Mới” nghĩa là được dạy rõ và có thể kiểm tra từ Unit đó; “ôn” nghĩa là đã được giới thiệu trước; “có hỗ trợ” nghĩa là chỉ dùng trong cụm/tình huống có mẫu hoặc chú giải, chưa chấm như mục tiêu độc lập. Có thể thay ví dụ và thứ tự bài nhỏ sau dạy thử, nhưng không chuyển mục tiêu mới sang bài kiểm tra trước khi giới thiệu nó.

| Unit | Kiến thức mới trọng tâm | Kiến thức phải tái sử dụng | Điều kiện đầu ra trước Unit kế tiếp |
|---|---|---|---|
| U1 — Giới thiệu | Chào hỏi; đại từ chủ ngữ; `be` khẳng định/phủ định/câu hỏi; `what/where`; thông tin tên, nước, thành phố, nghề | Bảng chữ cái/đánh vần tên được hỗ trợ; chữ hoa tên riêng và `I` | Điền/đọc hồ sơ ngắn; tự giới thiệu bằng vài câu mẫu; hỏi và trả lời tên/nơi đến |
| U2 — Số, giờ, lớp học | Số thường dùng, tuổi, giờ/ngày; `a/an`; số ít/số nhiều thông dụng; `how old/what time`; mệnh lệnh lớp học | `be`, thông tin cá nhân, hỏi–đáp ngắn | Đọc lịch/ghi chú lớp và tìm số/giờ; hỏi hoặc trả lời tuổi và giờ theo mẫu |
| U3 — Gia đình | Từ gia đình; tính từ mô tả cơ bản; tính từ sở hữu; `'s`; `have/has` trong mẫu | Đại từ, `be`, số và tuổi | Mô tả người thân 3–5 câu; xác định quan hệ/người trong hồ sơ hoặc sơ đồ |
| U4 — Đồ vật | `this/that/these/those`; `it/they`; tính từ + danh từ; vị trí cơ bản `in/on/under/next to` | `be`, mạo từ, số nhiều, màu sắc, sở hữu | Mô tả/chọn đúng đồ vật và vị trí qua ảnh/nhãn; gõ câu đơn theo tranh |
| U5 — Nhà cửa | `there is/there are`, câu hỏi/phủ định; danh từ đếm được/không đếm được phổ biến; `some` trong câu khẳng định có mẫu | Đồ vật, số nhiều, giới từ nơi chốn | Đọc mô tả phòng hoặc quảng cáo ngắn; nói/gõ nơi có đồ vật theo sơ đồ |
| U6 — Thói quen | Hiện tại đơn; `do/does` trong câu hỏi/phủ định; `-s/-es` ngôi thứ ba; trạng từ tần suất; giờ sinh hoạt | Số/giờ, `be`, động từ quen thuộc và câu hỏi Wh- | Đọc lịch/ngày thường và tìm hoạt động/thời gian; mô tả lịch sinh hoạt ngắn |
| U7 — Đồ ăn | Từ đồ ăn; sở thích với `like/don't like`; danh từ đếm được/không đếm được trong ngữ cảnh; `some/any` ở mẫu thông dụng; `would like` như cụm chức năng | Hiện tại đơn/câu hỏi, số lượng và cụm lịch sự | Chọn thông tin đúng từ thực đơn; gọi món hoặc nói sở thích bằng hội thoại mẫu |
| U8 — Địa điểm | Địa điểm, phương tiện, chỉ đường; mệnh lệnh; `can` trong yêu cầu đơn giản; từ/cụm chỉ hướng | `there is/are`, giới từ, câu hỏi `where`, cụm lịch sự | Theo được chỉ dẫn ngắn trên bản đồ; gõ/đọc chỉ dẫn theo trình tự |
| U9 — Mua sắm | Quần áo, kích cỡ, giá; `how much`; `this/these`; `Can I ...?` / `I'd like ...` trong tình huống mua hàng | Số, màu sắc, tính từ, `can` và cụm yêu cầu | Tìm món/giá/kích cỡ trong bảng; hoàn thành hỏi–đáp mua hàng |
| U10 — Sở thích | Từ hoạt động rảnh; hỏi/đáp `Do you ...?`; `like + noun`; `and/but`; `like + -ing` chỉ khi được đánh dấu là phần mở rộng có hỗ trợ | Hiện tại đơn, trạng từ tần suất, ngày trong tuần | Đọc hồ sơ/lời mời và nhận biết sở thích; viết/gõ vài câu về hoạt động quen thuộc |
| U11 — Thời tiết và kế hoạch | Từ thời tiết/mùa; `It is ...`; hiện tại tiếp diễn cho hành động đang diễn ra trong tranh; `be going to` chỉ ở mẫu kế hoạch gần có hỗ trợ | Tính từ, quần áo, ngày/giờ, hoạt động và sở thích | Ghép dự báo với kế hoạch; mô tả tranh hoặc lịch bằng câu ngắn, không kiểm tra biến đổi thì nâng cao |
| U12 — Sức khỏe và tổng ôn | Từ cơ thể/cảm giác; `have/has` trong mẫu triệu chứng; cụm xin trợ giúp; `should` chỉ như cụm lời khuyên có hỗ trợ; `was/were` là làm quen tùy chọn | Từ và cấu trúc đã học ở U1–U11 | Hoàn thành nhiệm vụ tổng hợp mới: lấy thông tin từ hồ sơ/lịch/đoạn ngắn, phản hồi bằng câu thuộc phạm vi; không chỉ chép lại câu đã học |

Để hạn chế quá tải, mỗi Unit nên kết thúc bằng một bài ôn nhỏ tích hợp thay vì thêm nhiều kiến thức mới. Nội dung U11–U12 có thể giảm hoặc chuyển thành phần mở rộng nếu dạy thử cho thấy nhóm người học mục tiêu chưa sẵn sàng; không nên đưa chúng thành điều kiện cứng để đạt mục tiêu cốt lõi A1.

### 7.3 Gói Lesson tối thiểu cho mỗi Unit

Một Unit cần có đủ bốn nhánh, nhưng không bắt buộc mỗi nhánh phải là một màn hình hoặc Lesson tách biệt. Có thể kết hợp trong 3–5 Lesson ngắn:

1. **Từ vựng/cụm từ:** nhận biết nghĩa và ngữ cảnh trước; sau đó nhớ lại từ/cụm từ. Dạy cụm chức năng cùng tình huống, không chỉ học từ đơn dịch sang tiếng Việt.
2. **Ngữ pháp:** giới thiệu một mục tiêu chính bằng ví dụ trong chủ đề; luyện nhận biết → chọn/điền → tự dùng. Ghi rõ điểm nào mới, điểm nào ôn và đáp án/biến thể hợp lệ.
3. **Gõ câu:** đi từ chép/ghép cụm có gợi ý đến gõ câu theo nghĩa/tình huống. Mỗi câu phải gắn các mã kiến thức đã học hoặc được đánh dấu có hỗ trợ.
4. **Đọc và dịch:** đọc một văn bản đời thường ngắn để tìm thông tin hoặc hiểu ý chính; câu hỏi hiểu nội dung là chính, dịch một số câu phù hợp là hoạt động bổ trợ.
5. **Ôn tích hợp:** dùng dữ liệu/tình huống mới nhưng chỉ kết hợp mục tiêu đã giới thiệu; phản hồi chỉ ra lỗi từ vựng, cấu trúc hoặc đọc hiểu cụ thể nếu hệ thống có dữ liệu để xác định.

Trước khi xuất bản, lập bảng truy vết cho từng bài tập: `unitCode`, `lessonType`, `objectiveIds`, `knowledgeItemIds`, `prerequisiteKnowledgeItemIds`, `exposureLevel` (`new`, `review`, `supported`) và tiêu chí đáp án. Nếu bài dùng một kiến thức có `exposureLevel: new`, phải có Lesson giới thiệu kiến thức đó trước bài luyện/đánh giá trong cùng lộ trình.

## 8. Quy tắc thiết kế bài gõ câu

Tăng dần mức tự chủ thay vì yêu cầu học thuộc một đáp án duy nhất:

1. **Nhận diện:** chọn câu đúng khớp với hình/ý nghĩa.
2. **Gõ có mẫu:** chép hoặc hoàn thành một phần câu; mục tiêu là chính tả và nhận dạng.
3. **Gõ có gợi ý:** sắp xếp từ, chọn từ trong ngân hàng hoặc dùng khung câu.
4. **Gõ theo nghĩa/tình huống:** tạo câu từ từ vựng và ngữ pháp đã học.
5. **Tự tạo có giới hạn:** trả lời về thông tin thật của người học, chấm theo các tiêu chí/đáp án chấp nhận được.

Quy tắc chấm cần được định nghĩa theo bài: chuẩn hóa khoảng trắng và chữ hoa là hợp lý cho nhiều bài; dấu câu có thể bỏ qua ở bài luyện chính tả nhưng phải tính ở bài viết nếu đó là mục tiêu. Với câu có nhiều cách nói tự nhiên, lưu nhiều đáp án hoặc dùng rubric; không so sánh chuỗi cứng rồi đánh sai mọi biến thể hợp lệ.

## 9. Quy tắc thiết kế bài đọc và dịch

- Dùng thể loại gần với đời sống A1: biểu mẫu, hồ sơ, lịch, tin nhắn, thực đơn, nhãn, biển báo và đoạn miêu tả ngắn.
- Bài đọc có mục tiêu hiểu cụ thể: tìm tên/giờ/giá, xác định người/vật, hiểu ý chính đơn giản hoặc nối thông tin.
- Độ khó đến từ mục tiêu ngôn ngữ đã dạy, không phải câu dài, từ hiếm hay kiến thức nền xa lạ.
- Một bài có thể có vài từ mới được chú giải; ghi chúng là “gặp có hỗ trợ”, không dùng làm câu hỏi từ vựng bắt buộc nếu chưa dạy.
- Hỏi hiểu trước, dịch sau. Chỉ yêu cầu dịch các câu/đoạn phù hợp mục tiêu; chấp nhận bản dịch tự nhiên tương đương.
- Đáp án dịch cần có ghi chú về nghĩa cốt lõi/biến thể chấp nhận được; không coi một cách diễn đạt tiếng Việt duy nhất là đáp án tuyệt đối.
- Tất cả đoạn đọc, câu hỏi và ví dụ trong sản phẩm phải do dự án tự viết hoặc có quyền sử dụng.

## 10. Mẫu cấu trúc một Lesson và metadata nên có

Mẫu sau mô tả ý nghĩa dữ liệu, không yêu cầu phải tạo tất cả collection ngay lập tức:

```json
{
  "courseLevel": "A1",
  "unitCode": "A1-U06",
  "lessonType": "typing",
  "title": "Nói về thói quen hằng ngày",
  "objectives": ["describe-daily-routine"],
  "knowledgeItemIds": [
    "present-simple-routine",
    "frequency-adverbs",
    "get-up",
    "have-breakfast"
  ],
  "prerequisiteKnowledgeItemIds": [
    "subject-pronouns",
    "be-present"
  ],
  "content": {},
  "status": "draft",
  "position": 2
}
```

Nội dung bài gõ/đọc nên được xác thực để mọi ID kiến thức tham chiếu đều tồn tại. Lược đồ hiện tại `Course → Unit → Lesson → Sentence` là nền tổ chức phù hợp; `Sentence` hiện lưu `textEn` và `translationVi`, nên thích hợp với câu song ngữ/câu mẫu, nhưng chưa đủ để đại diện bài đọc dài, điểm ngữ pháp, nhiều loại đáp án, câu hỏi hoặc tiến độ cá nhân.

## 11. Tiêu chí xuất bản Unit

Chỉ chuyển Unit từ `draft` sang `published` khi:

- Mục tiêu Unit mô tả được hành động người học có thể làm.
- Mỗi từ/cấu trúc mục tiêu có giải thích, ví dụ và liên kết đến hoạt động sử dụng.
- Bài gõ không kiểm tra kiến thức mới chưa dạy, trừ phần được đánh dấu rõ là có hỗ trợ.
- Bài đọc có thể hiểu bằng kiến thức đã học cộng với chú giải từ mới; có câu hỏi kiểm tra ý nghĩa chứ không chỉ dịch.
- Đáp án và biến thể hợp lệ đã được rà soát bởi người hiểu tiếng Anh; giải thích phản hồi không dạy sai quy tắc.
- Thứ tự Lesson rõ ràng, trạng thái tải/rỗng/lỗi của UI đã được kiểm tra, nội dung hiển thị tốt trên màn hình nhỏ.
- Đã kiểm thử luồng học như người mới: học/nhận biết → luyện có gợi ý → tự tạo → đọc/ôn.

Để đánh giá kết quả cuối A1, dùng nhiệm vụ mới cùng phạm vi kiến thức, không chỉ cho làm lại nguyên câu đã thuộc. Báo cáo nên tách hiểu từ, cấu trúc, gõ câu và đọc hiểu; không quy mọi lỗi về một điểm tổng.

## 12. Không đưa thành mục tiêu bắt buộc A1

Để giữ phạm vi hợp lý và tránh lấn sang cấp cao hơn, không đặt các nội dung sau làm điều kiện hoàn thành A1:

- Hệ thống đầy đủ các thì quá khứ/tương lai, câu điều kiện, mệnh đề quan hệ hoặc câu bị động.
- Đọc bài báo dài, văn bản trừu tượng, suy luận nhiều bước hoặc dịch đoạn dài.
- Viết luận, email công việc phức tạp, tranh luận hay giải thích quan điểm nhiều đoạn.
- Thành ngữ hiếm, từ học thuật chuyên ngành hoặc phân biệt sắc thái nâng cao.
- Dịch sát từng từ như thước đo duy nhất của năng lực đọc.

Một số cấu trúc có thể xuất hiện như cụm giao tiếp được học thuộc hoặc nội dung mở rộng có hỗ trợ, nhưng phải phân biệt rõ với kiến thức bắt buộc cần kiểm tra.

## 13. Kế hoạch làm sản phẩm: bắt đầu từ một Unit mẫu

Không nên biên soạn toàn bộ 12 Unit hoặc tạo hàng loạt schema trước khi thử một lát cắt hoàn chỉnh:

1. Chọn **Unit 1 hoặc Unit 6** làm pilot; Unit 1 dễ kiểm chứng với người mới, Unit 6 kiểm tra tốt cách liên kết từ và ngữ pháp.
2. Biên soạn gói từ/cụm và một điểm ngữ pháp chính cùng một số điểm ôn.
3. Tạo ít nhất một bài luyện nhận biết, một bài gõ có đáp án rõ, một bài đọc ngắn và một phần ôn tích hợp.
4. Lưu metadata liên kết bài với kiến thức; thử truy vấn từ Course đến nội dung và kiểm tra mỗi bài tham chiếu đúng Unit.
5. Thử với người học mới: ghi lại từ/cấu trúc gây vấp, câu nào bị chấm oan, bài đọc có từ chưa học và thời lượng thực tế.
6. Điều chỉnh nội dung và mô hình; chỉ sau đó mới mở rộng thành các Unit khác.

MVP nội dung nên hoàn thành **một Unit có chất lượng**, không phải cả A1 nhưng thiếu liên kết, đáp án và kiểm thử.

## 14. Tài liệu tham khảo và cách sử dụng

Các tài liệu dưới đây dùng để tham khảo mô tả trình độ, năng lực và cách phân cấp; chương trình trong file này là phần tổng hợp/biên soạn lại cho sản phẩm, không sao chép bài tập hay nội dung độc quyền:

1. **Council of Europe — CEFR Companion Volume (2020):** nguồn chính để đối chiếu mô tả năng lực theo tiếp nhận, sản sinh, tương tác và trung gian; dùng để xác định đầu ra giao tiếp thay vì xem danh sách ngữ pháp là mục tiêu cuối.  
   <https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4>
2. **Council of Europe — CEFR level descriptions:** giới thiệu sáu mức CEFR và mô tả dạng “can-do”; giúp giữ mục tiêu A1 ở giao tiếp quen thuộc, đơn giản và có hỗ trợ.  
   <https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale>
3. **Cambridge English — CEFR:** đối chiếu CEFR là thang sáu mức từ A1 đến C2; đây là nguồn diễn giải tổng quan, không phải syllabus chi tiết cho A1.  
   <https://www.cambridgeenglish.org/exams-and-tests/cefr/>
4. **English Profile (English Vocabulary Profile / English Grammar Profile):** nguồn tham khảo bổ sung để tra cứu mức độ từ/cấu trúc khi biên soạn. Không coi một mục tra cứu riêng lẻ là toàn bộ chuẩn A1; cần kiểm tra ngữ cảnh, nghĩa và mức phù hợp với người học Việt Nam.  
   <https://www.englishprofile.org/>
5. **British Council LearnEnglish:** nguồn tham khảo bổ sung về cách tổ chức nội dung Grammar/Vocabulary A1–A2 và hoạt động thực hành. Các trang này có thể thay đổi hoặc giới hạn truy cập; cần rà soát trực tiếp trước khi dùng để thẩm định một điểm kiến thức cụ thể. Nội dung bài học thuộc nguồn của British Council; chỉ dùng làm tham khảo, không sao chép vào sản phẩm.  
   Grammar: <https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar>  
   Vocabulary: <https://learnenglish.britishcouncil.org/vocabulary/a1-a2-vocabulary>

CEFR Companion Volume và trang tổng quan Cambridge đã được đối chiếu khi cập nhật phần căn cứ. Một số trang của Council of Europe/British Council và các công cụ tra cứu từ/ngữ pháp có thể yêu cầu truy cập trực tiếp; các nguồn đó được ghi là tài liệu tham khảo bổ sung, không dùng để khẳng định một danh sách từ/ngữ pháp A1 đầy đủ đã được xác minh. Những chủ đề, thứ tự, danh sách khởi tạo, ma trận tiến trình và quy tắc xuất bản trong tài liệu này là quyết định thiết kế đề xuất; cần kiểm tra ví dụ, bản dịch và độ khó qua dạy thử trước khi coi là chương trình chính thức của sản phẩm.
