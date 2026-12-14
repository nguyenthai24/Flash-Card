import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { setupSwagger } from './common/swagger/swagger';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { AllExceptionFilter } from './common/filters/all-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { ErrorCode } from './common/constants/error-code.constant';
import helmet from 'helmet';
import { ConfigService } from '@nestjs/config';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix('api');
  app.use(helmet());

  app.use(cookieParser());
  app.set('trust proxy', 1); // khi chạy sau Nginx để req.ip là IP thật
  // app.enableCors({ origin: process.env.CLIENT_ORIGIN, credentials: true });

  const config = app.get(ConfigService);
  const frontendOrigins = (
    config.get<string>('app.frontendUrl') ?? 'http://localhost:3010'
  )
    .split(',')
    .map((origin) => new URL(origin.trim()).origin);
  app.enableCors({ origin: frontendOrigins, credentials: true });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      exceptionFactory: (errors) => {
        // console.log(JSON.stringify(errors, null, 2));

        const formattedErrors = Object.fromEntries(
          errors.map((error) => [
            error.property,
            Object.values(error.constraints ?? {}),
          ]),
        );
        return new BadRequestException({
          message: 'Validation failed',
          error_code: ErrorCode.VALIDATION_ERROR,
          errors: formattedErrors,
          // errors: ValidationErrorUtil.format(errors),
        });
      },
    }),
  );

  app.useGlobalFilters(new AllExceptionFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());

  setupSwagger(app);

  // const config = new DocumentBuilder()
  //   .setTitle('Cats example')
  //   .setDescription('The cats API description')
  //   .setVersion('1.0')
  //   .addTag('cats')
  //   .build();
  // const documentFactory = () => SwaggerModule.createDocument(app, config);
  // SwaggerModule.setup('docs', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
