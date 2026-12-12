type Props = {
    toolbar?: React.ReactNode;
    children: React.ReactNode;
  };
  
  export default function SearchableList({
    toolbar,
    children,
  }: Props) {
    return (
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {toolbar && (
          <div className="border-b border-zinc-900 px-5 py-4">
            {toolbar}
          </div>
        )}
  
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {children}
        </div>
      </div>
    );
  }