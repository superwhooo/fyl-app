type Props = {
    title: string;
    count: number;
    active?: boolean;
    onClick?: () => void;
  };
  
  export default function IssueCluster({
    title,
    count,
    active = false,
    onClick,
  }: Props) {
    return (
      <button
        onClick={onClick}
        className={`
          flex
          w-full
          items-center
          justify-between
          rounded-2xl
          border
          px-5
          py-4
          transition
          ${
            active
              ? "border-zinc-700 bg-zinc-900"
              : "border-zinc-900 bg-zinc-950/20 hover:border-zinc-800"
          }
        `}
      >
        <span className="text-sm">
          {title}
        </span>
  
        <span className="text-sm text-zinc-500">
          {count}
        </span>
      </button>
    );
  }