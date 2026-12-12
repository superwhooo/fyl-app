"use client";

import Overlay from "@/components/surfaces/overlay";
import Input from "@/components/ui/input";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CommandPalette({
  open,
  // Removed unused onClose
}: Props) {
  if (!open) {
    return null;
  }

  return (
    <Overlay open={open}>
      <div className="w-full max-w-2xl rounded-[32px] border border-zinc-900 bg-black shadow-2xl">
        <div className="border-b border-zinc-900 p-5">
          <Input placeholder="Search commands..." />
        </div>

        <div className="max-h-[420px] overflow-y-auto p-3">
          <button className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition hover:bg-zinc-900">
            <span>Open Upload</span>

            <span className="text-xs text-zinc-500">
              ⌘U
            </span>
          </button>

          <button className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition hover:bg-zinc-900">
            <span>Open Workbench</span>

            <span className="text-xs text-zinc-500">
              ⌘K
            </span>
          </button>
        </div>
      </div>
    </Overlay>
  );
}