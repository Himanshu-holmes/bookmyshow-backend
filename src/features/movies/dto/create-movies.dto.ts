import { Type } from "class-transformer";
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsDate,
  IsNumber,
  Min,
  Max,
  isInt,
} from "class-validator";

// We need a way to tell TypeScript, "I know what I'm doing. A framework(nestjs) or library(class-transformer) will handle the initialization of these properties. Please don't worry about it."


export class CreateMovieDto {
  @IsNotEmpty()
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsInt()
  @Min(1)
  duration_mins!: number;

  @IsString()
  language!: string;

  @Type(() => Date)
  @IsDate()
  release_date!: Date;

  @IsString()
  genre!: string;

  @IsNumber()
  @Min(0)
  @Max(10)
  rating!: number;
}
