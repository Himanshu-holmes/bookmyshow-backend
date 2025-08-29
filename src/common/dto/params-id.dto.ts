import { IsNumberString } from "class-validator";

export class ParamIdDto {
  @IsNumberString() // This is the key validator for strings that should represent numbers
  id!: string;
}
