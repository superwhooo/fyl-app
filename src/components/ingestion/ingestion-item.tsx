import StatusPill from "@/components/data/status-pill";

type Props = {
  filename: string;
  issue?: string;
  status?:
    | "default"
    | "success"
    | "warning"
    | "danger";
};

export default function IngestionItem({
  filename,
  issue,
  status = "default",
}: Props) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-zinc-900 bg-zinc-950/20 px-5 py-4">
      <div>
        <p className="text-sm text-white">
          {filename}
        </p>

        {issue && (
          <p className="mt-1 text-xs text-zinc-500">
            {issue}
          </p>
        )}
      </div>

      <StatusPill
        label={issue ? "Issue" : "Ready"}
        variant={status}
      />
    </div>
  );
}