import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  muted?: boolean;
  className?: string;
};

export default function Text({
  children,
  muted = false,
  className,
}: Props) {
  return (
    <p
      className={cn(
        "text-sm leading-relaxed",
        muted
          ? "text-zinc-500"
          : "text-zinc-200",
        className
      )}
    >
      {children}
    </p>
  );
}