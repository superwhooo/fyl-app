type Props = {
    title?: string;
  };
  
  export default function LoadingState({
    title = "Loading...",
  }: Props) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-800 border-t-white" />
  
          <p className="mt-4 text-sm text-zinc-500">
            {title}
          </p>
        </div>
      </div>
    );
  }