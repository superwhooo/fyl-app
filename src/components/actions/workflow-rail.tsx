import Rail from "@/components/surfaces/rail";

export default function WorkflowRail({
  left,
  right,
}: {
  left?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <Rail>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {left}
        </div>

        <div className="flex items-center gap-3">
          {right}
        </div>
      </div>
    </Rail>
  );
}