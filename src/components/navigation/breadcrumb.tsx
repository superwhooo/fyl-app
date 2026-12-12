type Item = {
    label: string;
  };
  
  type Props = {
    items: Item[];
  };
  
  export default function Breadcrumb({
    items,
  }: Props) {
    return (
      <div className="flex items-center gap-3 text-sm text-zinc-500">
        {items.map((item, index) => (
          <div
            key={item.label}
            className="flex items-center gap-3"
          >
            <span>{item.label}</span>
  
            {index !== items.length - 1 && (
              <span className="text-zinc-700">
                /
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }