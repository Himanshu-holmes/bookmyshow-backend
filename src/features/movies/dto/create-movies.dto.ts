import { Type } from "class-transformer";
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  Max,
  IsInt,
  IsDate,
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

  @IsDate()
  @Type(() => Date)
  release_date!: Date;

  @IsString()
  genre!: string;

  @IsNumber()
  @Min(0)
  @Max(10)
  rating!: number;
}
