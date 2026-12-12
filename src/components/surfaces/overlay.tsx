type Props = {
    children: React.ReactNode;
    open?: boolean;
  };
  
  export default function Overlay({
    children,
    open = true,
  }: Props) {
    if (!open) {
      return null;
    }
  
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
        {children}
      </div>
    );
  }