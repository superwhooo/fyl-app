type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Rail({
  children,
  className = "",
}: Props) {
  return (
    <aside
      className={`
        flex
        h-full
        flex-col
        border-r
        border-zinc-900
        bg-black
        ${className}
      `}
    >
      {children}
    </aside>
  );
}