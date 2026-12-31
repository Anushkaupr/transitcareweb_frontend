"use client";

import "reflect-metadata";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import { PasswordStrength } from "./PasswordStrength";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver,
    defaultValues: { role: "passenger", agreeTerms: false },
  });

  const selectedRole = useWatch({ control, name: "role" }) ?? "passenger";
  const password = useWatch({ control, name: "password" }) ?? "";
  const [showPassword, setShowPassword] = useState(false);

  const onValid = (data: RegisterDto) => {
    console.log("Register form values:", { ...data, password: "(hidden)" });
    alert("Ready to send to backend");
  };

  return (
    <form
      noValidate
      className="flex w-full flex-col gap-3.5"
      onSubmit={handleSubmit(onValid)}
    >
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold text-[#0F2A44]">
          Select your role
        </span>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() =>
              setValue("role", "passenger", { shouldValidate: true })
            }
            className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-[13px] font-medium transition ${
              selectedRole === "passenger"
                ? "bg-[#DCE2F3] text-[#1D2D44]"
                : "border border-[#D4DFE9] bg-white text-[#4E6478]"
            }`}
          >
            {selectedRole === "passenger" && (
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
            Passenger
          </button>

          <button
            type="button"
            onClick={() =>
              setValue("role", "authority", { shouldValidate: true })
            }
            className={`flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-[13px] font-medium transition ${
              selectedRole === "authority"
                ? "bg-[#DCE2F3] text-[#1D2D44]"
                : "border border-[#D4DFE9] bg-white text-[#4E6478]"
            }`}
          >
            {selectedRole === "authority" && (
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
            Transport Authority
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="name"
          className="text-[13px] font-semibold text-[#0F2A44]"
        >
          Full Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Enter your full name"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby="name-error"
          className="h-11 w-full rounded-lg border border-[#D4DFE9] bg-white px-3.5 text-sm text-[#0F2A44] placeholder:text-[#A0ABB5] focus:border-[#2FB34B] focus:ring-2 focus:ring-[#2FB34B]/20 focus:outline-none"
          {...register("name")}
        />
        {errors.name && (
          <p
            id="name-error"
            role="alert"
            className="text-xs font-semibold text-red-600"
          >
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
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
          className="h-11 w-full rounded-lg border border-[#D4DFE9] bg-white px-3.5 text-sm text-[#0F2A44] placeholder:text-[#A0ABB5] focus:border-[#2FB34B] focus:ring-2 focus:ring-[#2FB34B]/20 focus:outline-none"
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

      <div className="flex flex-col gap-1">
        <label
          htmlFor="phone"
          className="text-[13px] font-semibold text-[#0F2A44]"
        >
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="Enter your phone number"
          autoComplete="tel"
          inputMode="tel"
          required
          aria-invalid={!!errors.phone}
          aria-describedby="phone-error"
          className="h-11 w-full rounded-lg border border-[#D4DFE9] bg-white px-3.5 text-sm text-[#0F2A44] placeholder:text-[#A0ABB5] focus:border-[#2FB34B] focus:ring-2 focus:ring-[#2FB34B]/20 focus:outline-none"
          {...register("phone")}
        />
        {errors.phone && (
          <p
            id="phone-error"
            role="alert"
            className="text-xs font-semibold text-red-600"
          >
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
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
            placeholder="Create a password"
            autoComplete="new-password"
            required
            aria-invalid={!!errors.password}
            aria-describedby="password-strength password-error"
            className="h-11 w-full rounded-lg border border-[#D4DFE9] bg-white pr-11 pl-3.5 text-sm text-[#0F2A44] placeholder:text-[#A0ABB5] focus:border-[#2FB34B] focus:ring-2 focus:ring-[#2FB34B]/20 focus:outline-none"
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
        <PasswordStrength id="password-strength" password={password} />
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

      <div className="mt-1 flex flex-col gap-1">
        <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#2D3E50]">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-[#4E6478] text-[#2FB34B] focus:ring-[#2FB34B]"
            {...register("agreeTerms")}
          />
          <span>I agree to the Terms and Conditions</span>
        </label>
        {errors.agreeTerms && (
          <p role="alert" className="text-xs font-semibold text-red-600">
            {errors.agreeTerms.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 h-11 w-full cursor-pointer rounded-lg bg-[#2FB34B] text-sm font-semibold text-white shadow-md shadow-[#2FB34B]/25 transition hover:bg-[#279a40]"
      >
        Register
      </button>
    </form>
  );
}