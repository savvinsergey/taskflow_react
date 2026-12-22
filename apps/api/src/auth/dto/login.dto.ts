import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail, IsNotEmpty, IsString,
} from 'class-validator';

export class LoginDto {
  @ApiProperty({
    type: String,
    maxLength: 100,
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    type: String,
    format: 'password',
    writeOnly: true,
  })
  @IsString()
  @IsNotEmpty()
  password!: string;
}
