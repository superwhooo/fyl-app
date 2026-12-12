"use client";

type Props = {
  step:
    | "images"
    | "information"
    | "review";

  uploading?: boolean;
  paused?: boolean;

  onNext: () => void;
  onBack: () => void;
};

export default function ActionBar({
  step,
  uploading = false,
  onNext,
  onBack,
}: Props) {
  const getPrimaryLabel = () => {
    if (step === "images") {
      return "Upload";
    }

    if (
      step === "information"
    ) {
      return "Associate";
    }

    return "Complete";
  };

  return (
    <div className="flex items-center justify-between border-t border-zinc-900 px-8 py-5">
      <div className="flex items-center gap-3">
        {uploading && (
          <>
            <button className="rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm text-white transition hover:border-zinc-700">
              Pause
            </button>

            <button className="rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-3 text-sm text-white transition hover:border-zinc-700">
              Cancel
            </button>
          </>
        )}
      </div>

      <div className="flex items-center gap-3">
        {step !== "images" && (
          <button
            onClick={onBack}
            className="rounded-2xl border border-zinc-800 px-6 py-3 text-sm text-white transition hover:border-zinc-700"
          >
            Back
          </button>
        )}

        <button
          onClick={onNext}
          className="rounded-2xl bg-white px-6 py-3 text-sm text-black transition hover:opacity-90"
        >
          {getPrimaryLabel()}
        </button>
      </div>
    </div>
  );
}