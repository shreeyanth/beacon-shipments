import { type Shipment } from "@/data/shipments";
import StatusBadge from "./StatusBadge";
import AvatarInitials from "./AvatarInitials";
import ProgressBar from "./ProgressBar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Package, Calendar, Weight } from "lucide-react";

interface ShipmentModalProps {
  shipment: Shipment | null;
  open: boolean;
  onClose: () => void;
}

const InfoRow = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start gap-3">
    <Icon className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  </div>
);

const ShipmentModal = ({ shipment, open, onClose }: ShipmentModalProps) => {
  if (!shipment) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-xl flex items-center gap-3">
            {shipment.id}
            <StatusBadge status={shipment.status} />
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-2">
          <ProgressBar status={shipment.status} />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1.5">Sender</p>
              <div className="flex items-center gap-2">
                <AvatarInitials name={shipment.sender} />
                <div>
                  <p className="text-sm font-medium text-foreground">{shipment.sender}</p>
                  <p className="text-xs text-muted-foreground">{shipment.origin}</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1.5">Recipient</p>
              <div className="flex items-center gap-2">
                <AvatarInitials name={shipment.recipient} />
                <div>
                  <p className="text-sm font-medium text-foreground">{shipment.recipient}</p>
                  <p className="text-xs text-muted-foreground">{shipment.destination}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
            <InfoRow icon={Package} label="Description" value={shipment.description} />
            <InfoRow icon={Weight} label="Weight" value={shipment.weight} />
            <InfoRow icon={Calendar} label="Created" value={shipment.createdAt} />
            <InfoRow icon={Calendar} label="Est. Delivery" value={shipment.estimatedDelivery} />
            <InfoRow icon={MapPin} label="Origin" value={shipment.origin} />
            <InfoRow icon={MapPin} label="Destination" value={shipment.destination} />
          </div>

          <p className="text-xs text-muted-foreground">
            Last updated: {shipment.lastUpdate}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShipmentModal;
