type Props = {
    children: React.ReactNode;
  };
  
  export default function Sidebar({
    children,
  }: Props) {
    return (
      <aside className="flex h-full w-[280px] flex-col border-r border-zinc-900 bg-black">
        {children}
      </aside>
    );
  }