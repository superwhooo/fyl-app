type Props = {
    children: React.ReactNode;
  };
  
  export default function FilterGroup({
    children,
  }: Props) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {children}
      </div>
    );
  }