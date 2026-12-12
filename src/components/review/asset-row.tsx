import StatusPill from "@/components/data/status-pill";

type Props = {
  filename: string;
  issue?: string;
  selected?: boolean;
};

export default function AssetRow({
  filename,
  issue,
  selected = false,
}: Props) {
  return (
    <div
      className={`
        flex
        items-center
        justify-between
        rounded-2xl
        border
        px-5
        py-4
        transition
        ${
          selected
            ? "border-zinc-700 bg-zinc-900"
            : "border-zinc-900 bg-zinc-950/20 hover:border-zinc-800"
        }
      `}
    >
      <div className="flex items-center gap-4">
        <input type="checkbox" />

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 text-xs text-zinc-500">
          IMG
        </div>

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
      </div>

      <StatusPill
        label={issue ? "Issue" : "Ready"}
        variant={
          issue ? "warning" : "success"
        }
      />
    </div>
  );
}