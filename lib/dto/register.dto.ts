import {
  Equals,
  IsEmail,
  IsIn,
  IsNotEmpty,
  Matches,
  MinLength,
} from "class-validator";

export class RegisterDto {
  @IsIn(["passenger", "authority"], { message: "Select a valid role." })
  role: "passenger" | "authority" = "passenger";

  @IsNotEmpty({ message: "Enter your full name." })
  name = "";

  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  @IsNotEmpty({ message: "Enter your phone number." })
  phone = "";

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, {
    message: "Use at least one letter and one number.",
  })
  @MinLength(8, { message: "Use at least 8 characters." })
  password = "";

  @Equals(true, { message: "You must agree to the Terms and Conditions." })
  agreeTerms = false;
}