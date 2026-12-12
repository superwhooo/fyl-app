import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

const sizeMap = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
  xl: "text-6xl",
};

export default function Heading({
  children,
  size = "md",
  className,
}: Props) {
  return (
    <h2
      className={cn(
        "font-medium tracking-tight text-white",
        sizeMap[size],
        className
      )}
    >
      {children}
    </h2>
  );
}