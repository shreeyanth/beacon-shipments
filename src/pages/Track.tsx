import { useSearchParams } from "react-router-dom";
import { Package, MapPin, Clock, Phone, AlertTriangle, CheckCircle2, Truck, CircleDot, PackageCheck } from "lucide-react";

interface TrackingShipment {
  id: string;
  sender: string;
  receiver: string;
  receiverPhone: string;
  origin: string;
  destination: string;
  status: "picked-up" | "in-transit" | "out-for-delivery" | "delivered";
  estimatedDelivery: string;
  timeline: { step: string; location: string; timestamp: string; done: boolean }[];
}

const MOCK_TRACKING: Record<string, TrackingShipment> = {
  "SHP-001": {
    id: "SHP-001",
    sender: "Aisha Menon",
    receiver: "Ravi Kapoor",
    receiverPhone: "+91 9876543223",
    origin: "Mumbai, MH",
    destination: "Delhi, DL",
    status: "delivered",
    estimatedDelivery: "2026-03-25",
    timeline: [
      { step: "Picked Up", location: "Mumbai Hub, MH", timestamp: "2026-03-21 09:30 AM", done: true },
      { step: "In Transit", location: "Nagpur Sorting Center", timestamp: "2026-03-22 02:15 PM", done: true },
      { step: "Out for Delivery", location: "Delhi Distribution Center", timestamp: "2026-03-24 07:00 AM", done: true },
      { step: "Delivered", location: "Delivered to recipient", timestamp: "2026-03-24 11:42 AM", done: true },
    ],
  },
  "SHP-002": {
    id: "SHP-002",
    sender: "Felix Larsson",
    receiver: "Camille Dubois",
    receiverPhone: "+91 9123456789",
    origin: "Bangalore, KA",
    destination: "Chennai, TN",
    status: "in-transit",
    estimatedDelivery: "2026-03-29",
    timeline: [
      { step: "Picked Up", location: "Bangalore Hub, KA", timestamp: "2026-03-26 10:00 AM", done: true },
      { step: "In Transit", location: "En route to Chennai", timestamp: "2026-03-27 04:30 PM", done: true },
      { step: "Out for Delivery", location: "—", timestamp: "Pending", done: false },
      { step: "Delivered", location: "—", timestamp: "Pending", done: false },
    ],
  },
};

function maskName(name: string): string {
  return name.split(" ").map(p => p[0] + "***").join(" ");
}

function maskPhone(phone: string): string {
  if (phone.length < 6) return phone;
  return phone.slice(0, 4) + " ******* " + phone.slice(-2);
}

const stepIcons: Record<string, typeof Package> = {
  "Picked Up": PackageCheck,
  "In Transit": Truck,
  "Out for Delivery": CircleDot,
  "Delivered": CheckCircle2,
};

const Track = () => {
  const [params] = useSearchParams();
  const trackingId = params.get("id") || "";
  const shipment = MOCK_TRACKING[trackingId];

  if (!shipment) {
    return (
      <div className="min-h-screen bg-[hsl(220,20%,8%)] flex items-center justify-center px-4">
        <div className="text-center max-w-sm fade-up">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-xl font-display font-bold text-[hsl(30,10%,92%)] mb-2">Shipment Not Found</h1>
          <p className="text-sm text-[hsl(220,8%,45%)] mb-1">
            We couldn't find a shipment with ID <span className="font-mono text-[hsl(30,12%,70%)]">{trackingId || "—"}</span>
          </p>
          <p className="text-xs text-[hsl(220,8%,35%)]">Please check your tracking link and try again.</p>
        </div>
      </div>
    );
  }

  const statusColor = shipment.status === "delivered" ? "emerald" : shipment.status === "in-transit" ? "blue" : shipment.status === "out-for-delivery" ? "purple" : "amber";
  const statusLabel = shipment.status.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");

  return (
    <div className="min-h-screen bg-[hsl(220,20%,8%)] px-4 py-8">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8 fade-up">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[hsl(220,15%,14%)] border border-[hsl(220,12%,20%)] mb-3">
            <Package className="w-6 h-6 text-[hsl(30,12%,80%)]" />
          </div>
          <h1 className="text-lg font-display font-bold text-[hsl(30,10%,92%)]">CourierFlow Tracking</h1>
        </div>

        {/* Status badge */}
        <div className="text-center mb-6 fade-up" style={{ animationDelay: "50ms" }}>
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
            statusColor === "emerald" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25" :
            statusColor === "blue" ? "bg-blue-500/15 text-blue-400 border border-blue-500/25" :
            statusColor === "purple" ? "bg-purple-500/15 text-purple-400 border border-purple-500/25" :
            "bg-amber-500/15 text-amber-400 border border-amber-500/25"
          }`}>
            <span className={`w-2 h-2 rounded-full ${
              statusColor === "emerald" ? "bg-emerald-400" : statusColor === "blue" ? "bg-blue-400" : statusColor === "purple" ? "bg-purple-400" : "bg-amber-400"
            } ${shipment.status !== "delivered" ? "animate-pulse" : ""}`} />
            {statusLabel}
          </span>
        </div>

        {/* Shipment info card */}
        <div className="bg-[hsl(220,15%,12%)] border border-[hsl(220,12%,18%)] rounded-2xl p-5 mb-6 fade-up" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-sm text-[hsl(30,12%,70%)] font-semibold">{shipment.id}</span>
            <div className="flex items-center gap-1.5 text-xs text-[hsl(220,8%,45%)]">
              <Clock className="w-3.5 h-3.5" />
              Est. {shipment.estimatedDelivery}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-[hsl(220,8%,40%)] uppercase tracking-wider">Sender</span>
              <p className="text-[hsl(30,10%,85%)] mt-0.5">{maskName(shipment.sender)}</p>
            </div>
            <div>
              <span className="text-xs text-[hsl(220,8%,40%)] uppercase tracking-wider">Receiver</span>
              <p className="text-[hsl(30,10%,85%)] mt-0.5">{maskName(shipment.receiver)}</p>
              <p className="text-xs text-[hsl(220,8%,35%)] mt-0.5">{maskPhone(shipment.receiverPhone)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[hsl(220,12%,18%)]">
            <MapPin className="w-4 h-4 text-[hsl(220,8%,40%)]" />
            <span className="text-sm text-[hsl(30,10%,80%)]">{shipment.origin}</span>
            <span className="text-[hsl(220,8%,30%)]">→</span>
            <span className="text-sm text-[hsl(30,10%,80%)]">{shipment.destination}</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-[hsl(220,15%,12%)] border border-[hsl(220,12%,18%)] rounded-2xl p-5 mb-6 fade-up" style={{ animationDelay: "150ms" }}>
          <h2 className="text-sm font-semibold text-[hsl(30,10%,85%)] mb-4">Tracking Timeline</h2>
          <div className="space-y-0">
            {shipment.timeline.map((t, i) => {
              const Icon = stepIcons[t.step] || Package;
              const isLast = i === shipment.timeline.length - 1;
              return (
                <div key={t.step} className="flex gap-3">
                  {/* Line + dot */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      t.done ? "bg-emerald-500/15 text-emerald-400" : "bg-[hsl(220,14%,16%)] text-[hsl(220,8%,30%)]"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {!isLast && (
                      <div className={`w-0.5 h-10 ${t.done ? "bg-emerald-500/30" : "bg-[hsl(220,12%,18%)]"}`} />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pt-1 pb-4">
                    <p className={`text-sm font-medium ${t.done ? "text-[hsl(30,10%,90%)]" : "text-[hsl(220,8%,35%)]"}`}>{t.step}</p>
                    <p className={`text-xs mt-0.5 ${t.done ? "text-[hsl(220,8%,50%)]" : "text-[hsl(220,8%,28%)]"}`}>{t.location}</p>
                    <p className={`text-xs ${t.done ? "text-[hsl(220,8%,40%)]" : "text-[hsl(220,8%,25%)]"}`}>{t.timestamp}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Need help */}
        <div className="text-center fade-up" style={{ animationDelay: "200ms" }}>
          <a
            href="mailto:support@courierflow.com"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[hsl(220,15%,14%)] border border-[hsl(220,12%,20%)] text-sm text-[hsl(30,10%,80%)] hover:border-[hsl(220,12%,26%)] transition-all"
          >
            <Phone className="w-4 h-4" />
            Need help?
          </a>
        </div>
      </div>
    </div>
  );
};

export default Track;
