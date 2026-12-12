import AppCTA from "@/components/actions/app-cta";

type Props = {
  title?: string;
  description?: string;
  placeholder?: string;
};

export default function SourceLinkInput({
  title = "Use Link",
  description = "Paste Drive, Dropbox, ZIP, or source links.",
  placeholder = "Paste link",
}: Props) {
  return (
    <div className="rounded-[28px] border border-zinc-900 bg-zinc-950/20 p-5">
      <div>
        <h3 className="text-lg font-medium">
          {title}
        </h3>

        <p className="mt-2 text-sm text-zinc-500">
          {description}
        </p>
      </div>

      <div className="mt-5 flex gap-3">
        <input
          placeholder={placeholder}
          className="
            flex-1
            rounded-2xl
            border
            border-zinc-800
            bg-black
            px-5
            py-3
            text-sm
            outline-none
            transition
            focus:border-zinc-700
          "
        />

        <AppCTA variant="secondary">
          Add
        </AppCTA>
      </div>
    </div>
  );
}