import ProgressState from "@/components/data/progress-state";

type Props = {
  progress: number;
  total: number;
  uploaded: number;
};

export default function UploadQueue({
  progress,
  total,
  uploaded,
}: Props) {
  return (
    <div className="rounded-[28px] border border-zinc-900 bg-zinc-950/20 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-400">
            Upload Queue
          </p>

          <p className="mt-2 text-lg font-medium">
            {uploaded.toLocaleString()} /{" "}
            {total.toLocaleString()} files
          </p>
        </div>
      </div>

      <div className="mt-5">
        <ProgressState
          label="Upload Progress"
          progress={progress}
        />
      </div>
    </div>
  );
}