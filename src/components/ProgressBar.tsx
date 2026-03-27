import { type ShipmentStatus, statusConfig } from "@/data/shipments";

interface ProgressBarProps {
  status: ShipmentStatus;
}

const ProgressBar = ({ status }: ProgressBarProps) => {
  const config = statusConfig[status];

  return (
    <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700 ease-out progress-glow"
        style={{
          width: `${config.progress}%`,
          background: `linear-gradient(90deg, hsl(var(${config.cssVar}) / 0.6), hsl(var(${config.cssVar})))`,
          color: `hsl(var(${config.cssVar}))`,
        }}
      />
    </div>
  );
};

export default ProgressBar;
