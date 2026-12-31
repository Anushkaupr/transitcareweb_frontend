import { passwordStrength } from "@/lib/password-strength";

const levels = [
  { label: "", bar: "" },
  { label: "Too weak", bar: "bg-red-500" },
  { label: "Fair", bar: "bg-[#3482E3]" },
  { label: "Good", bar: "bg-[#3482E3]" },
  { label: "Strong", bar: "bg-[#2FB34B]" },
];

export function PasswordStrength({
  id,
  password,
}: {
  id: string;
  password: string;
}) {
  const score = passwordStrength(password);
  const { label, bar } = levels[score];

  return (
    <div className="flex items-center gap-3">
      <div aria-hidden className="flex flex-1 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-150 ${
              step <= score ? bar : "bg-[#0F2A44]/10"
            }`}
          />
        ))}
      </div>
      <p
        id={id}
        role="status"
        className="min-w-[72px] text-right text-xs font-semibold text-[#4E6478]"
      >
        {label && <span className="sr-only">Password strength: </span>}
        {label}
      </p>
    </div>
  );
}