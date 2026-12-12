import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function ScrollArea({
  children,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "min-h-0 overflow-y-auto",
        className
      )}
    >
      {children}
    </div>
  );
}