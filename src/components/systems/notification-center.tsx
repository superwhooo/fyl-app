type Notification = {
    id: number;
    title: string;
    description?: string;
  };
  
  type Props = {
    items: Notification[];
  };
  
  export default function NotificationCenter({
    items,
  }: Props) {
    return (
      <div className="flex w-[360px] flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-zinc-900 bg-zinc-950/80 p-4 backdrop-blur"
          >
            <p className="text-sm font-medium text-white">
              {item.title}
            </p>
  
            {item.description && (
              <p className="mt-2 text-sm text-zinc-500">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    );
  }