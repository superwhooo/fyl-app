type Props = {
    valid: boolean;
    issueCount: number;
  };
  
  export default function ValidationState({
    valid,
    issueCount,
  }: Props) {
    return (
      <div
        className={`
          rounded-[24px]
          border
          p-5
          ${
            valid
              ? "border-emerald-900/40 bg-emerald-950/10"
              : "border-yellow-900/40 bg-yellow-950/10"
          }
        `}
      >
        <p className="text-sm text-zinc-400">
          Validation Status
        </p>
  
        <p className="mt-3 text-lg font-medium">
          {valid
            ? "Ready to Complete"
            : `${issueCount} issues remaining`}
        </p>
      </div>
    );
  }