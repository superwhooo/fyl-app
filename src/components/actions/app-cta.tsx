"use client";

type Props = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  onClick?: () => void;
};

export default function AppCTA({
  children,
  variant = "primary",
  disabled = false,
  onClick,
}: Props) {
  const variants = {
    primary:
      "bg-white text-black hover:opacity-90",

    secondary:
      "border border-zinc-800 bg-zinc-900 text-white hover:border-zinc-700",

    ghost:
      "text-zinc-400 hover:text-white",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        h-12
        rounded-2xl
        px-6
        text-sm
        transition
        disabled:cursor-not-allowed
        disabled:opacity-40
        ${variants[variant]}
      `}
    >
      {children}
    </button>
  );
}