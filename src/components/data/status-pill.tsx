type Props = {
    label: string;
    variant?:
      | "default"
      | "success"
      | "warning"
      | "danger";
  };
  
  export default function StatusPill({
    label,
    variant = "default",
  }: Props) {
    const variants = {
      default:
        "border-zinc-800 bg-zinc-900 text-zinc-300",
  
      success:
        "border-emerald-900/40 bg-emerald-950/20 text-emerald-200",
  
      warning:
        "border-yellow-900/40 bg-yellow-950/20 text-yellow-200",
  
      danger:
        "border-red-900/40 bg-red-950/20 text-red-200",
    };
  
    return (
      <div
        className={`
          inline-flex
          items-center
          rounded-full
          border
          px-3
          py-1
          text-xs
          ${variants[variant]}
        `}
      >
        {label}
      </div>
    );
  }