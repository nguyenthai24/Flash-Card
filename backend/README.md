<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ yarn install
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## Run tests

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Dữ liệu học từ mẫu

File `src/seeds/seed-learning.ts` chứa dữ liệu mẫu và script để tạo
2 collection, 4 bộ từ công khai, 1 bộ cá nhân, 23 thẻ,
tiến độ, hoạt động 5 ngày và cài đặt học mẫu cho một user đã tồn tại.
Nội dung do dự án tự tạo, không lấy dữ liệu từ website tham khảo.

Chỉ chạy với **database phát triển hoặc database thử nghiệm**. Lấy `_id` của
user từ collection `users`, kiểm tra `MONGODB_URI` trỏ đúng database, rồi chạy:

```bash
# Khi MONGODB_URI đã được thiết lập trong môi trường:
npm run seed:learning -- <user-object-id>

# Hoặc dùng file môi trường phát triển với Node.js hỗ trợ --env-file:
node --env-file=.env.development -r ts-node/register -r tsconfig-paths/register src/seeds/seed-learning.ts <user-object-id>
```

Script chỉ thêm bản ghi còn thiếu, không thay thế tiến độ, hoạt động hoặc
cài đặt đã có. Không chạy đồng thời nhiều bản seed cho cùng một user; nếu chạy
lại vào ngày khác, các ngày hoạt động mẫu mới có thể được thêm. Nếu cài đặt
đã tồn tại, ngày hoạt động được tính theo múi giờ trong cài đặt đó. Các ngày,
thời gian và tiến độ là **dữ liệu giả**, không phản ánh hoạt động thực.
Script không tự tạo index; cần quản lý index MongoDB trước khi triển khai API.

## Dữ liệu luyện gõ câu A1

File `src/seeds/data/typing-a1.txt` là seed nội dung gõ câu A1 được biên soạn
mới, gồm 12 Unit, 3 Lesson mỗi Unit và 10 câu mỗi Lesson (360 câu). Mỗi câu
được lưu dưới dạng cặp `[câu tiếng Anh, nghĩa tiếng Việt]`; script tự tạo
`chunksEn` để dùng làm gợi ý khi luyện. Đây là nội dung luyện gõ theo chủ đề
A1, không phải toàn bộ kiến thức A1 hay nội dung chép từ nguồn bên ngoài.
Khung chương trình và giới hạn phạm vi được mô tả tại
`../CHUONG-TRINH-KIEN-THUC-A1.md`.

Chỉ chạy với **database phát triển hoặc database thử nghiệm**. Hãy kiểm tra
`MONGODB_URI` trỏ đúng database trước khi chạy; script từ chối chạy nếu
`NODE_ENV=production`. Từ thư mục `backend`, chạy:

```bash
# Khi MONGODB_URI đã được thiết lập:
npm run seed:typing

# Hoặc nạp URI từ file môi trường phát triển (Node.js hỗ trợ --env-file):
node --env-file=.env.development -r ts-node/register -r tsconfig-paths/register src/seeds/seed-typing.ts
```

Seed tạo Course/Unit/Lesson còn thiếu và thêm câu còn thiếu. Có thể chạy lại
mà không nhân đôi nội dung. Nếu vị trí câu đã có nội dung khác, script dừng
thay vì ghi đè dữ liệu hiện có. Script không tạo index và không lưu tiến độ
người học. Nếu database đã được nạp seed pilot trước đây, bài pilot cũ được giữ
nguyên nên Unit đầu có thể còn thêm một Lesson ngoài 3 Lesson mới.

## API nội dung học qua gõ câu

Các endpoint dưới đây yêu cầu cookie `access_token` của người đã đăng nhập:

```text
GET /api/courses
GET /api/courses/:courseId/units
GET /api/units/:unitId/lessons
GET /api/lessons/:lessonId/sentences
```

Kết quả nằm trong `data`, sắp theo `position` tăng dần. Chỉ nội dung đã
`published` và có các cấp cha đã xuất bản mới hiển thị. ID sai định dạng trả
400, cấp cha không tồn tại hoặc chưa xuất bản trả 404; danh sách rỗng trả 200
với `data: []`. Các câu được trả đầy đủ cả tiếng Anh và bản dịch; hiện chưa có
API chấm bài hay lưu tiến độ. Để có nội dung cho các endpoint này, chạy seed A1
ở mục trên.

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
