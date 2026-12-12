export default function PageFrame({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div className="flex h-full flex-col overflow-hidden px-5 py-5">
        {children}
      </div>
    );
  }