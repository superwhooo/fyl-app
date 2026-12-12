type Props = {
    title: string;
    description?: string;
  };
  
  export default function WarningState({
    title,
    description,
  }: Props) {
    return (
      <div className="rounded-[28px] border border-yellow-900/40 bg-yellow-950/10 p-6">
        <div className="flex items-start gap-4">
          <div className="mt-1 h-3 w-3 rounded-full bg-yellow-400" />
  
          <div>
            <h3 className="text-lg font-medium text-yellow-100">
              {title}
            </h3>
  
            {description && (
              <p className="mt-2 text-sm text-yellow-200/70">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }