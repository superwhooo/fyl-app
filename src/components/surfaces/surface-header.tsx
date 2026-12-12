type Props = {
    title: string;
    description?: string;
    actions?: React.ReactNode;
  };
  
  export default function SurfaceHeader({
    title,
    description,
    actions,
  }: Props) {
    return (
      <div className="flex items-start justify-between border-b border-zinc-900 px-8 py-7">
        <div>
          <h2 className="text-[20px] font-medium text-white">
            {title}
          </h2>
  
          {description && (
            <p className="mt-2 text-sm text-zinc-500">
              {description}
            </p>
          )}
        </div>
  
        {actions && (
          <div className="flex items-center gap-2">
            {actions}
          </div>
        )}
      </div>
    );
  }