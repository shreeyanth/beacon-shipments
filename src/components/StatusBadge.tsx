import { type ShipmentStatus, statusConfig } from "@/data/shipments";

interface StatusBadgeProps {
  status: ShipmentStatus;
  size?: "sm" | "md";
}

const StatusBadge = ({ status, size = "md" }: StatusBadgeProps) => {
  const config = statusConfig[status];
  const sizeClasses = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium font-body ${sizeClasses}`}
      style={{
        background: `hsl(${getComputedHsl(config.cssVar)} / 0.12)`,
        color: `hsl(${getComputedHsl(config.cssVar)})`,
      }}
    >
      <span
        className="status-dot"
        style={{ background: `hsl(${getComputedHsl(config.cssVar)})` }}
      />
      {config.label}
    </span>
  );
};

function getComputedHsl(cssVar: string): string {
  // Return the var reference for CSS
  return `var(${cssVar})`;
}

export default StatusBadge;
