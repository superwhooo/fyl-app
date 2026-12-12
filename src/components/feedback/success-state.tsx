type Props = {
    title: string;
    description?: string;
  };
  
  export default function SuccessState({
    title,
    description,
  }: Props) {
    return (
      <div className="rounded-[28px] border border-emerald-900/40 bg-emerald-950/10 p-6">
        <div className="flex items-start gap-4">
          <div className="mt-1 h-3 w-3 rounded-full bg-emerald-400" />
  
          <div>
            <h3 className="text-lg font-medium text-emerald-100">
              {title}
            </h3>
  
            {description && (
              <p className="mt-2 text-sm text-emerald-200/70">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }