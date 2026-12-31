import { IsNotEmpty } from "class-validator";

export class LoginDto {
  @IsNotEmpty({ message: "Enter your email or username." })
  identifier = "";

  @IsNotEmpty({ message: "Enter your password." })
  password = "";
}