export type ShipmentStatus = "pending" | "in-transit" | "out-for-delivery" | "delivered" | "failed";

export interface Shipment {
  id: string;
  sender: string;
  recipient: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  weight: string;
  createdAt: string;
  estimatedDelivery: string;
  lastUpdate: string;
  description: string;
}

const names = [
  "Aisha Patel", "Marcus Chen", "Elena Volkov", "James Okonkwo", "Sofia Reyes",
  "Liam Nakamura", "Priya Sharma", "David Kim", "Fatima Al-Rashid", "Noah Bergström",
  "Yuki Tanaka", "Oscar Mendez", "Zara Ibrahim", "Felix Larsson", "Camille Dubois",
  "Ravi Kapoor", "Hana Watanabe", "Leo Fischer", "Amara Diallo", "Ethan Brooks"
];

const cities = [
  "New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX", "Phoenix, AZ",
  "San Francisco, CA", "Seattle, WA", "Denver, CO", "Miami, FL", "Boston, MA",
  "Portland, OR", "Austin, TX", "Nashville, TN", "Atlanta, GA", "Minneapolis, MN"
];

const descriptions = [
  "Electronics package", "Documents envelope", "Fragile glassware", "Clothing bundle",
  "Book collection", "Medical supplies", "Auto parts", "Kitchen appliances",
  "Art prints", "Musical instrument", "Sports equipment", "Office supplies",
  "Garden tools", "Pet supplies", "Cosmetics set"
];

const statuses: ShipmentStatus[] = ["pending", "in-transit", "out-for-delivery", "delivered", "failed"];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function generateShipments(count: number = 48): Shipment[] {
  const shipments: Shipment[] = [];
  for (let i = 0; i < count; i++) {
    const r = (offset: number) => seededRandom(i * 100 + offset);
    const senderIdx = Math.floor(r(1) * names.length);
    let recipientIdx = Math.floor(r(2) * names.length);
    if (recipientIdx === senderIdx) recipientIdx = (recipientIdx + 1) % names.length;
    const originIdx = Math.floor(r(3) * cities.length);
    let destIdx = Math.floor(r(4) * cities.length);
    if (destIdx === originIdx) destIdx = (destIdx + 1) % cities.length;

    const statusIdx = Math.floor(r(5) * statuses.length);
    const day = Math.floor(r(6) * 28) + 1;
    const estDay = day + Math.floor(r(7) * 7) + 1;

    shipments.push({
      id: `CF-${String(1000 + i).slice(0)}`,
      sender: names[senderIdx],
      recipient: names[recipientIdx],
      origin: cities[originIdx],
      destination: cities[destIdx],
      status: statuses[statusIdx],
      weight: `${(r(8) * 20 + 0.5).toFixed(1)} kg`,
      createdAt: `2026-03-${String(day).padStart(2, "0")}`,
      estimatedDelivery: `2026-04-${String(Math.min(estDay, 28)).padStart(2, "0")}`,
      lastUpdate: `2026-03-${String(Math.min(day + Math.floor(r(9) * 5), 28)).padStart(2, "0")}`,
      description: descriptions[Math.floor(r(10) * descriptions.length)],
    });
  }
  return shipments;
}

export const statusConfig: Record<ShipmentStatus, { label: string; cssVar: string; progress: number }> = {
  pending: { label: "Pending", cssVar: "--status-pending", progress: 10 },
  "in-transit": { label: "In Transit", cssVar: "--status-in-transit", progress: 45 },
  "out-for-delivery": { label: "Out for Delivery", cssVar: "--status-out-for-delivery", progress: 75 },
  delivered: { label: "Delivered", cssVar: "--status-delivered", progress: 100 },
  failed: { label: "Failed", cssVar: "--status-failed", progress: 0 },
};
