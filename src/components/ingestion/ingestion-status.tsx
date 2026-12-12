import StatusPill from "@/components/data/status-pill";

type Props = {
  status:
    | "ready"
    | "uploading"
    | "paused"
    | "validated";
};

export default function IngestionStatus({
  status,
}: Props) {
  const map = {
    ready: {
      label: "Ready",
      variant: "default" as const,
    },

    uploading: {
      label: "Uploading",
      variant: "warning" as const,
    },

    paused: {
      label: "Paused",
      variant: "danger" as const,
    },

    validated: {
      label: "Validated",
      variant: "success" as const,
    },
  };

  return (
    <StatusPill
      label={map[status].label}
      variant={map[status].variant}
    />
  );
}