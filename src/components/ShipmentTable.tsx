import { type Shipment } from "@/data/shipments";
import StatusBadge from "./StatusBadge";
import AvatarInitials from "./AvatarInitials";
import ProgressBar from "./ProgressBar";

interface ShipmentTableProps {
  shipments: Shipment[];
  onSelect: (s: Shipment) => void;
}

const ShipmentTable = ({ shipments, onSelect }: ShipmentTableProps) => (
  <div className="overflow-x-auto rounded-lg border border-border bg-card">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border">
          {["ID", "Sender", "Recipient", "Route", "Status", "Progress", "Est. Delivery"].map(h => (
            <th key={h} className="text-left px-4 py-3 font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {shipments.map((s, i) => (
          <tr
            key={s.id}
            onClick={() => onSelect(s)}
            className="border-b border-border last:border-0 hover:bg-accent/50 cursor-pointer transition-colors fade-up"
            style={{ animationDelay: `${i * 20}ms` }}
          >
            <td className="px-4 py-3 font-display font-semibold text-foreground">{s.id}</td>
            <td className="px-4 py-3">
              <div className="flex items-center gap-2">
                <AvatarInitials name={s.sender} size="sm" />
                <span className="text-foreground">{s.sender}</span>
              </div>
            </td>
            <td className="px-4 py-3">
              <div className="flex items-center gap-2">
                <AvatarInitials name={s.recipient} size="sm" />
                <span className="text-foreground">{s.recipient}</span>
              </div>
            </td>
            <td className="px-4 py-3 text-muted-foreground text-xs">
              {s.origin} → {s.destination}
            </td>
            <td className="px-4 py-3"><StatusBadge status={s.status} size="sm" /></td>
            <td className="px-4 py-3 w-32"><ProgressBar status={s.status} /></td>
            <td className="px-4 py-3 text-muted-foreground">{s.estimatedDelivery}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ShipmentTable;
