type Props = {
    label: string;
    progress: number;
  };
  
  export default function ProgressState({
    label,
    progress,
  }: Props) {
    return (
      <div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-400">
            {label}
          </span>
  
          <span className="text-zinc-500">
            {progress}%
          </span>
        </div>
  
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-900">
          <div
            className="h-full rounded-full bg-white transition-all"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>
    );
  }