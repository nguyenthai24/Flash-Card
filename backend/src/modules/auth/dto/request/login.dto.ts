import { IsPassword } from '@/common/decorators/validators/is-password.decorator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

const NormalizeEmail = () =>
  Transform(({ value }) => String(value).trim().toLocaleLowerCase());

export class LoginDto {
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  @NormalizeEmail()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password123',
    description: 'User password',
  })
  @IsPassword()
  password: string;

  @ApiProperty({
    example: true,
    description: 'Remember me option',
  })
  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}

export class EmailDto {
  @IsEmail() @NormalizeEmail() email: string;
}
export class TokenDto {
  @IsString() token: string;
} // 32 byte base64url = 43 ký tự

export class ResetPasswordDto extends TokenDto {
  @ApiProperty({
    example: 'P@ssw0rd123',
    description: 'User re-entered password',
  })
  @IsPassword()
  newPassword: string;
}

export class ChangePasswordDto {
  @ApiProperty({
    example: 'P@ssw0rd123',
    description: 'User re-entered password',
  })
  @IsOptional()
  @IsPassword()
  currentPassword?: string; // user chỉ dùng Google chưa có mật khẩu cũ

  @ApiProperty({
    example: 'P@ssw0rd123',
    description: 'User re-entered password',
  })
  @IsPassword()
  newPassword: string;
}

export class VerifyEmailDto {
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  @IsEmail()
  @NormalizeEmail()
  email: string;
  @ApiProperty({
    example: '123456',
    description: 'Verification code',
  })
  @IsString()
  @Length(6, 6)
  code: string;
}

export class ResendVerificationDto {
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  @IsEmail()
  @NormalizeEmail()
  email: string;
}
