import { type Shipment, type ShipmentStatus, statusConfig } from "@/data/shipments";
import { TrendingUp, Package, Clock, AlertTriangle } from "lucide-react";

interface AnalyticsPanelProps {
  shipments: Shipment[];
}

const AnalyticsPanel = ({ shipments }: AnalyticsPanelProps) => {
  const total = shipments.length;
  const byStat = (s: ShipmentStatus) => shipments.filter(sh => sh.status === s).length;
  const delivered = byStat("delivered");
  const failed = byStat("failed");
  const inTransit = byStat("in-transit");
  const rate = total > 0 ? ((delivered / total) * 100).toFixed(1) : "0";

  const stats = [
    { label: "Total Shipments", value: total, icon: Package, color: "var(--primary)" },
    { label: "Delivery Rate", value: `${rate}%`, icon: TrendingUp, color: "var(--status-delivered)" },
    { label: "In Transit", value: inTransit, icon: Clock, color: "var(--status-in-transit)" },
    { label: "Failed", value: failed, icon: AlertTriangle, color: "var(--status-failed)" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className="bg-card border border-border rounded-lg p-4 fade-up"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <s.icon className="w-4 h-4" style={{ color: `hsl(${s.color})` }} />
            <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
          </div>
          <p className="text-2xl font-display font-bold text-foreground">{s.value}</p>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsPanel;
