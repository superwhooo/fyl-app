export default function SectionFrame({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <section className="rounded-[32px] border border-zinc-900 bg-black">
        {children}
      </section>
    );
  }