import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
};

const columnMap = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

export default function Grid({
  children,
  columns = 3,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "grid gap-5",
        columnMap[columns],
        className
      )}
    >
      {children}
    </div>
  );
}