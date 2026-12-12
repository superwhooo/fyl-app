import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  gap?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
};

const gapMap = {
  xs: "gap-2",
  sm: "gap-3",
  md: "gap-5",
  lg: "gap-8",
  xl: "gap-12",
};

export default function Stack({
  children,
  gap = "md",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col",
        gapMap[gap],
        className
      )}
    >
      {children}
    </div>
  );
}