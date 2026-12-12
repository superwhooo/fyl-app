type Props = {
    title: string;
    description?: string;
  };
  
  export default function SystemMessage({
    title,
    description,
  }: Props) {
    return (
      <div className="rounded-2xl border border-zinc-900 bg-zinc-950/20 px-5 py-4">
        <p className="text-sm font-medium text-white">
          {title}
        </p>
  
        {description && (
          <p className="mt-2 text-sm text-zinc-500">
            {description}
          </p>
        )}
      </div>
    );
  }