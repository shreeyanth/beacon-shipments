import { type Shipment } from "@/data/shipments";
import StatusBadge from "./StatusBadge";
import AvatarInitials from "./AvatarInitials";
import ProgressBar from "./ProgressBar";
import { MapPin, Package } from "lucide-react";

interface ShipmentCardProps {
  shipment: Shipment;
  index: number;
  onClick: () => void;
}

const ShipmentCard = ({ shipment, index, onClick }: ShipmentCardProps) => (
  <div
    onClick={onClick}
    className="hover-lift bg-card rounded-lg border border-border p-5 cursor-pointer fade-up"
    style={{ animationDelay: `${index * 40}ms` }}
  >
    <div className="flex items-start justify-between mb-3">
      <span className="font-display font-semibold text-sm text-foreground tracking-wide">
        {shipment.id}
      </span>
      <StatusBadge status={shipment.status} size="sm" />
    </div>

    <p className="text-xs text-muted-foreground mb-3 line-clamp-1">
      <Package className="inline w-3 h-3 mr-1 -mt-0.5" />
      {shipment.description}
    </p>

    <div className="flex items-center gap-2 mb-3">
      <AvatarInitials name={shipment.sender} size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-foreground truncate">{shipment.sender}</p>
        <p className="text-xs text-muted-foreground flex items-center gap-1 truncate">
          <MapPin className="w-3 h-3 shrink-0" />{shipment.origin}
        </p>
      </div>
    </div>

    <div className="flex items-center gap-2 mb-4">
      <AvatarInitials name={shipment.recipient} size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-foreground truncate">{shipment.recipient}</p>
        <p className="text-xs text-muted-foreground flex items-center gap-1 truncate">
          <MapPin className="w-3 h-3 shrink-0" />{shipment.destination}
        </p>
      </div>
    </div>

    <ProgressBar status={shipment.status} />
  </div>
);

export default ShipmentCard;
