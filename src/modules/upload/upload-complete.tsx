"use client";

import Stack from "@/components/ui/stack";
import Heading from "@/components/ui/heading";
import Text from "@/components/ui/text";
import Cluster from "@/components/ui/cluster";

type Props = {
  onRestart: () => void;
};

export default function UploadComplete({
  onRestart,
}: Props) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <Stack
        gap="md"
        className="items-center"
      >
        <Heading size="lg">
          Upload Complete
        </Heading>

        <Text muted>
          Assets processed
          successfully.
        </Text>

        <Cluster>
          <button className="rounded-2xl border border-zinc-800 px-6 py-3 text-sm text-white transition hover:border-zinc-700">
            Dashboard
          </button>

          <button className="rounded-2xl bg-white px-6 py-3 text-sm text-black transition hover:opacity-90">
            Workbench
          </button>

          <button
            onClick={onRestart}
            className="rounded-2xl border border-zinc-800 px-6 py-3 text-sm text-white transition hover:border-zinc-700"
          >
            Upload Again
          </button>
        </Cluster>
      </Stack>
    </div>
  );
}