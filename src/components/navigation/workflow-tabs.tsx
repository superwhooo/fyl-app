type Step = {
  id: string;
  label: string;
};

export default function WorkflowTabs({
  steps,
  active,
}: {
  steps: Step[];
  active: string;
}) {
  return (
    <div className="flex items-center gap-3">
      {steps.map((step, index) => {
        const isActive =
          step.id === active;

        return (
          <div
            key={step.id}
            className={`flex items-center gap-3 rounded-full border px-5 py-2 text-xs uppercase tracking-[0.24em] transition ${
              isActive
                ? "border-emerald-500/30 bg-emerald-500/10 text-white"
                : "border-zinc-800 bg-zinc-950 text-zinc-500"
            }`}
          >
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                isActive
                  ? "bg-emerald-400 text-black"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {index + 1}
            </div>

            <span>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}