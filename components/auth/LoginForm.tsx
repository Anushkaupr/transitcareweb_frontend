"use client";

import "reflect-metadata";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({ resolver });

  const [showPassword, setShowPassword] = useState(false);

  const onValid = (data: LoginDto) => {
    console.log("Login form values:", { ...data, password: "(hidden)" });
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
          htmlFor="identifier"
          className="text-[13px] font-semibold text-[#0F2A44]"
        >
          Email or Username
        </label>
        <input
          id="identifier"
          type="text"
          placeholder="Enter your email or username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          aria-invalid={!!errors.identifier}
          aria-describedby="identifier-error"
          className="h-11 w-full rounded-lg border border-[#D4DFE9] bg-white px-3.5 text-sm text-[#0F2A44] placeholder:text-[#A0ABB5] focus:border-[#3482E3] focus:ring-2 focus:ring-[#3482E3]/20 focus:outline-none"
          {...register("identifier")}
        />
        {errors.identifier && (
          <p
            id="identifier-error"
            role="alert"
            className="text-xs font-semibold text-red-600"
          >
            {errors.identifier.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="password"
          className="text-[13px] font-semibold text-[#0F2A44]"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            aria-invalid={!!errors.password}
            aria-describedby="password-error"
            className="h-11 w-full rounded-lg border border-[#D4DFE9] bg-white pr-11 pl-3.5 text-sm text-[#0F2A44] placeholder:text-[#A0ABB5] focus:border-[#3482E3] focus:ring-2 focus:ring-[#3482E3]/20 focus:outline-none"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-[#5A7184] hover:text-[#0F2A44]"
          >
            {showPassword ? (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 2 12 2 12a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            )}
          </button>
        </div>
        {errors.password && (
          <p
            id="password-error"
            role="alert"
            className="text-xs font-semibold text-red-600"
          >
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="flex justify-end">
        <Link
          href="/forget-password"
          className="text-[13px] font-medium text-[#5A7184] hover:text-[#0F2A44] hover:underline"
        >
          Forgot Password?
        </Link>
      </div>

      <button
        type="submit"
        className="mt-2 h-11 w-full cursor-pointer rounded-lg bg-[#3482E3] text-sm font-semibold text-white shadow-md shadow-[#3482E3]/25 transition hover:bg-[#2a73ce]"
      >
        Login
      </button>
    </form>
  );
}