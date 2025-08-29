import { Type } from "class-transformer";
import {
  IsString,
  IsInt,
  IsDate,
  IsNumber,
  Min,
  Max,
  IsOptional,
} from "class-validator";

export class UpdateMovieDto {
    @IsOptional() @IsString() title?:string;
    @IsOptional() @IsString() description?:string;
    @IsOptional() @IsInt() @Min(1) duration_mins?:number;
    @IsOptional() @IsString() language?: string;
    @IsOptional() @Type(()=>Date) @IsDate() release_date?:Date;
    @IsOptional() @IsNumber() @Min(0) @Max(10) rating?: number; 
}
