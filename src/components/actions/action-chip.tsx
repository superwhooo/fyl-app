export default function ActionChip({
    children,
    active = false,
  }: {
    children: React.ReactNode;
    active?: boolean;
  }) {
    return (
      <button
        className={`rounded-xl border px-3 py-2 text-xs transition ${
          active
            ? "border-zinc-700 bg-zinc-900"
            : "border-zinc-900 bg-zinc-950 hover:border-zinc-800"
        }`}
      >
        {children}
      </button>
    );
  }