type Props = {
    label: string;
    value: string;
    positive?: boolean;
  };
  
  export default function MetricCard({
    label,
    value,
    positive = false,
  }: Props) {
    return (
      <div
        className={`
          rounded-[24px]
          border
          p-5
          ${
            positive
              ? "border-emerald-900/40 bg-emerald-950/10"
              : "border-zinc-900 bg-zinc-950/30"
          }
        `}
      >
        <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">
          {label}
        </p>
  
        <p
          className={`
            mt-4
            text-3xl
            font-medium
            ${
              positive
                ? "text-emerald-100"
                : "text-white"
            }
          `}
        >
          {value}
        </p>
      </div>
    );
  }