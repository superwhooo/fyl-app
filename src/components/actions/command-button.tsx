export default function CommandButton({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <button className="rounded-2xl bg-white px-6 py-3 text-sm text-black transition hover:opacity-90">
        {children}
      </button>
    );
  }