type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Surface({
  children,
  className = "",
}: Props) {
  return (
    <section
      className={`
        rounded-[32px]
        border
        border-zinc-900
        bg-black
        ${className}
      `}
    >
      {children}
    </section>
  );
}