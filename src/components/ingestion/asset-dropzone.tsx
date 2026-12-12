"use client";

import { Upload } from "lucide-react";

type Props = {
  title?: string;
  description?: string;
  onClick?: () => void;
};

export default function AssetDropzone({
  title = "Add Files",
  description = "Drag files here or click to browse",
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="
        flex
        h-[240px]
        w-full
        flex-col
        items-center
        justify-center
        rounded-[28px]
        border
        border-dashed
        border-zinc-800
        bg-zinc-950/20
        transition
        hover:border-zinc-700
        hover:bg-zinc-950/40
      "
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900">
        <Upload className="h-7 w-7 text-zinc-400" />
      </div>

      <p className="mt-5 text-lg font-medium">
        {title}
      </p>

      <p className="mt-2 text-sm text-zinc-500">
        {description}
      </p>
    </button>
  );
}