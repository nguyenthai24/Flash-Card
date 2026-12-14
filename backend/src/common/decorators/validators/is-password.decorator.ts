import { registerDecorator, ValidationOptions } from 'class-validator';

/**
 * Decorator to validate password format
 * Dài từ 8 đến 128 ký tự.
 * Có ít nhất một chữ cái (a–z hoặc A–Z).
 * Có ít nhất một chữ số (0–9).
 * Chỉ chứa chữ cái, chữ số hoặc các ký tự đặc biệt: @ $ ! % * ? &.
 * Không bắt buộc có ký tự đặc biệt hoặc chữ hoa.
 */
export function IsPassword(options?: ValidationOptions) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      name: 'isPassword',
      target: object.constructor,
      propertyName,
      options,
      validator: {
        validate(value: unknown): boolean {
          if (typeof value !== 'string' || !value) return false;

          const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,128}$/;
          return typeof value === 'string' && regex.test(value);
        },
        defaultMessage: () => 'Mật khẩu không hợp lệ',
      },
    });
  };
}
