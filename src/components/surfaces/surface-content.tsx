type Props = {
    children: React.ReactNode;
    className?: string;
  };
  
  export default function SurfaceContent({
    children,
    className = "",
  }: Props) {
    return (
      <div className={`p-8 ${className}`}>
        {children}
      </div>
    );
  }