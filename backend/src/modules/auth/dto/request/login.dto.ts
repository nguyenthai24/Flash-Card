import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'example@gmail.com',
    description: 'User email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password123',
    description: 'User password',
  })
  @IsString()
  @MaxLength(128)
  password: string;

  @ApiProperty({
    example: 'password123',
    description: 'User password',
  })
  @IsOptional()
  @IsBoolean()
  rememberMe?: boolean;
}
