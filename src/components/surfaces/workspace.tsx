import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Workspace({
  children,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden px-5 py-5",
        className
      )}
    >
      {children}
    </div>
  );
}