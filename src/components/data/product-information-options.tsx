"use client";

import {
  Database,
  FileSpreadsheet,
  Pencil,
} from "lucide-react";

const options = [
  {
    title: "Upload Spreadsheet",
    description:
      "Upload CSV or Excel files.",
    icon: FileSpreadsheet,
  },
  {
    title: "Link Existing Data",
    description:
      "Connect existing systems.",
    icon: Database,
  },
  {
    title: "Enter Manually",
    description:
      "Add product details manually.",
    icon: Pencil,
  },
];

export default function ProductInformationOptions() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {options.map((option) => {
        const Icon = option.icon;

        return (
          <button
            key={option.title}
            className="
              flex
              min-h-[320px]
              flex-col
              rounded-[28px]
              border
              border-zinc-900
              bg-black
              p-7
              text-left
              transition
              hover:border-zinc-700
            "
          >
            <div
              className="
                mb-8
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                border
                border-zinc-800
                bg-zinc-950
              "
            >
              <Icon
                size={20}
                className="text-zinc-400"
              />
            </div>

            <h3 className="mb-3 text-[30px] font-light tracking-[-0.04em] text-white">
              {option.title}
            </h3>

            <p className="text-sm text-zinc-500">
              {option.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}