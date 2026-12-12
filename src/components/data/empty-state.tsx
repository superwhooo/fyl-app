type Props = {
    title: string;
    description?: string;
  };
  
  export default function EmptyState({
    title,
    description,
  }: Props) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <h3 className="text-xl font-medium text-white">
          {title}
        </h3>
  
        {description && (
          <p className="mt-3 max-w-md text-sm text-zinc-500">
            {description}
          </p>
        )}
      </div>
    );
  }