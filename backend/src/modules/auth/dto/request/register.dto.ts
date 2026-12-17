import { IsPassword } from '@/common/decorators/validators/is-password.decorator';
import { IsPhoneNumber } from '@/common/decorators/validators/is-phone-number.decorator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsOptional } from 'class-validator';

const NormalizeEmail = () =>
  Transform(({ value }) => String(value).trim().toLocaleLowerCase());

export class RegisterDto {
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  @IsOptional()
  @NormalizeEmail()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'P@ssw0rd123',
    description: 'User password',
  })
  @IsPassword()
  password: string;

  @ApiProperty({
    example: 'P@ssw0rd123',
    description: 'User re-entered password',
  })
  @IsPassword()
  re_password: string;
}
