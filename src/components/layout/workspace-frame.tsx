export default function WorkspaceFrame({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div className="flex flex-1 overflow-hidden">
        {children}
      </div>
    );
  }