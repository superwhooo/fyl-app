type Props = {
    title: string;
    description?: string;
    action?: React.ReactNode;
  };
  
  export default function EmptyWorkspace({
    title,
    description,
    action,
  }: Props) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <h2 className="text-2xl font-medium text-white">
          {title}
        </h2>
  
        {description && (
          <p className="mt-3 max-w-md text-sm text-zinc-500">
            {description}
          </p>
        )}
  
        {action && (
          <div className="mt-6">
            {action}
          </div>
        )}
      </div>
    );
  }