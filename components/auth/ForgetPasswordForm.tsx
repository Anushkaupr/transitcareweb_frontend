"use client";

import "reflect-metadata";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({ resolver });

  const onValid = (data: ForgetPasswordDto) => {
    console.log("Forget password form values:", data);
    alert("Ready to send to backend");
  };

  return (
    <form
      noValidate
      className="flex w-full flex-col gap-4"
      onSubmit={handleSubmit(onValid)}
    >
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="email"
          className="text-[13px] font-semibold text-[#0F2A44]"
        >
          Email Address
        </label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email address"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
          className="h-11 w-full rounded-lg border border-[#D4DFE9] bg-white px-3.5 text-sm text-[#0F2A44] placeholder:text-[#A0ABB5] focus:border-[#3482E3] focus:ring-2 focus:ring-[#3482E3]/20 focus:outline-none"
          {...register("email")}
        />
        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="text-xs font-semibold text-red-600"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 h-11 w-full cursor-pointer rounded-lg bg-[#3482E3] text-sm font-semibold text-white shadow-md shadow-[#3482E3]/25 transition hover:bg-[#2a73ce]"
      >
        Send reset link
      </button>
    </form>
  );
}