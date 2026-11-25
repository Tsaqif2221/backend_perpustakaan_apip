import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateBukuDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  judul: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  penulis: string;
}