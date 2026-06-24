import logo from "@/assets/lafit-logo-local-cropped.png";

export function LafitLogo({
  className,
  imgClassName,
  variant = "default",
}: {
  className?: string;
  imgClassName?: string;
  variant?: "default" | "light";
}) {
  return (
    <span className={`inline-flex items-center ${className ?? ""}`}>
      <img
        src={logo}
        alt="LAFIT"
        className={`${imgClassName ?? "h-9 w-auto"} object-contain ${variant === "light" ? "brightness-0 invert" : ""}`}
      />
    </span>
  );
}
