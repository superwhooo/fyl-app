import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Panel({
  children,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "rounded-[32px] border border-zinc-900 bg-black",
        className
      )}
    >
      {children}
    </div>
  );
}