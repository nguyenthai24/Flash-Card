import { IsPassword } from '@/common/decorators/validators/is-password.decorator';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ResendVerificationDto {
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  @IsEmail()
  email: string;
}

export class TokenDto {
  @IsString()
  token: string;
}

export class VerifyEmailDto {
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: '123456',
    description: 'Verification code sent to the user email',
  })
  @IsString()
  @Matches(/^\d{6}$/, { message: 'Mã OTP phải gồm 6 chữ số.' })
  code: string;
}

export class ResetPasswordDto extends TokenDto {
  @ApiProperty({
    example: 'P@ssw0rd123',
    description: 'User password',
  })
  @IsPassword()
  password: string;

  @ApiProperty({
    example: 'P@ssw0rd123',
    description: 'User password confirmation',
  })
  @IsPassword()
  re_password: string;
}
