import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

import type { Request, Response } from 'express';

import { AppException } from '@/common/exceptions/app.exception';
import { ErrorCode } from '@/common/constants/error-code.constant';
import { ThrottlerException } from '@nestjs/throttler/dist/throttler.exception';

// Cấu trúc response chuẩn khi API xảy ra lỗi
interface ErrorResponse {
  success: false;
  error_code: number;
  error_message: string;
  data: unknown;
}

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  // Logger riêng cho AllExceptionFilter
  private readonly logger = new Logger(AllExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    // Lấy HTTP context để truy cập request và response
    const ctx = host.switchToHttp();

    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Xác định HTTP status và chuẩn hóa dữ liệu lỗi
    const statusCode = this.getHttpStatus(exception);
    const errorResponse = this.buildErrorResponse(exception);

    // Ghi log chi tiết cho mọi exception
    this.logException(exception, request, statusCode, errorResponse);

    // Trả response lỗi về client
    response.status(statusCode).json(errorResponse);
  }

  /**
   * Xác định HTTP status từ exception.
   * Nếu không phải HttpException thì mặc định là 500.
   */
  private getHttpStatus(exception: unknown): number {
    if (exception instanceof HttpException) {
      return exception.getStatus();
    }

    return HttpStatus.INTERNAL_SERVER_ERROR;
  }

  /**
   * Chuẩn hóa tất cả exception về cấu trúc response thống nhất.
   */
  private buildErrorResponse(exception: unknown): ErrorResponse {
    // 1. Xử lý lỗi nghiệp vụ do ứng dụng chủ động tạo ra
    if (exception instanceof AppException) {
      return {
        success: false,
        error_code: exception.errorCode,
        error_message: exception.message,
        data: null,
      };
    }

    // 2. Xử lý lỗi validation được tạo từ ValidationPipe
    if (exception instanceof BadRequestException) {
      const body = exception.getResponse();

      // Kiểm tra response có chứa danh sách lỗi validation hay không
      if (typeof body === 'object' && body !== null) {
        const errors =
          'errors' in body &&
          typeof body.errors === 'object' &&
          body.errors !== null &&
          !Array.isArray(body.errors)
            ? body.errors
            : null;

        if (errors) {
          return {
            success: false,
            error_code: this.getHttpErrorCode(
              exception,
              ErrorCode.VALIDATION_ERROR,
            ),
            error_message:
              'message' in body && typeof body.message === 'string'
                ? body.message
                : 'Validation failed',
            data: errors,
          };
        }
      }
    }

    // xử lý lỗi quá nhiều yêu cầu (throttling)
    if (exception instanceof ThrottlerException) {
      return {
        success: false,
        error_code: ErrorCode.TOO_MANY_REQUESTS,
        error_message: 'Bạn thao tác quá nhanh, vui lòng thử lại sau.',
        data: null,
      };
    }

    // 3. Xử lý các HTTP exception khác như 400, 401, 403, 404, 409...
    if (exception instanceof HttpException) {
      const message = this.getHttpErrorMessage(exception);
      return {
        success: false,
        error_code: this.getHttpErrorCode(exception),
        error_message: message,
        data: null,
      };
    }

    // 4. Xử lý các exception không xác định hoặc lỗi ngoài dự kiến
    return {
      success: false,
      error_code: ErrorCode.INTERNAL_SERVER_ERROR,
      error_message: 'Internal server error',
      data: null,
    };
  }

  private getHttpErrorCode(
    exception: HttpException,
    fallback?: ErrorCode,
  ): number {
    const body = exception.getResponse();
    if (
      typeof body === 'object' &&
      body !== null &&
      'error_code' in body &&
      typeof body.error_code === 'number'
    ) {
      return body.error_code;
    }

    return fallback ?? this.getErrorCode(exception.getStatus());
  }

  /**
   * Chuyển đổi HTTP status thành mã lỗi tương ứng của ứng dụng.
   */
  private getErrorCode(statusCode: number): ErrorCode {
    switch (statusCode) {
      case HttpStatus.BAD_REQUEST:
        return ErrorCode.BAD_REQUEST;

      case HttpStatus.UNAUTHORIZED:
        return ErrorCode.UNAUTHORIZED;

      case HttpStatus.FORBIDDEN:
        return ErrorCode.FORBIDDEN;

      case HttpStatus.NOT_FOUND:
        return ErrorCode.NOT_FOUND;

      case HttpStatus.CONFLICT:
        return ErrorCode.CONFLICT;
      case HttpStatus.TOO_MANY_REQUESTS:
        return ErrorCode.TOO_MANY_REQUESTS;

      default:
        return ErrorCode.INTERNAL_SERVER_ERROR;
    }
  }

  /**
   * Lấy thông báo lỗi an toàn từ HttpException.
   * Không trả về các thông tin kỹ thuật nội bộ của server.
   */
  private getHttpErrorMessage(exception: HttpException): string {
    const exceptionResponse = exception.getResponse();

    // Trường hợp response là một chuỗi
    if (typeof exceptionResponse === 'string') {
      return exceptionResponse;
    }

    // Trường hợp response là object có thuộc tính message
    if (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null &&
      'message' in exceptionResponse
    ) {
      const message = exceptionResponse.message;

      if (typeof message === 'string') {
        return message;
      }

      // Không trả trực tiếp mảng message mặc định của NestJS
      if (Array.isArray(message)) {
        return 'Request validation failed';
      }
    }

    return 'HTTP request failed';
  }

  /**
   * Ghi log đầy đủ exception và request để hỗ trợ theo dõi, debug.
   */
  private logException(
    exception: unknown,
    request: Request,
    statusCode: number,
    errorResponse: ErrorResponse,
  ): void {
    const message = [
      `Request failed: ${request.method} ${request.originalUrl}`,
      `HTTP status: ${statusCode}`,
      `Error code: ${errorResponse.error_code}`,
      `Error message: ${errorResponse.error_message}`,
    ].join(' | ');

    this.logger.error(
      message,
      exception instanceof Error ? exception.stack : String(exception),
    );
  }
}
