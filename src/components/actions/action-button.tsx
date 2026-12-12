export default function ActionButton({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <button className="rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm transition hover:border-zinc-700">
        {children}
      </button>
    );
  }