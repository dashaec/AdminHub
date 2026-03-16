export type ShipmentStatus =
  | "BOOKED"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "AT_PORT"
  | "IN_CUSTOMS"
  | "CUSTOMS_CLEARED"
  | "INTER_ISLAND_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "EXCEPTION";

export interface ShipmentEvent {
  id: string;
  status: ShipmentStatus;
  location?: string;
  description: string;
  timestamp: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  status: ShipmentStatus;
  productDescription: string;
  originPort: string;
  destinationPort: string;
  carrier?: string;
  vesselName?: string;
  departureDate?: string;
  arrivalDate?: string;
  customsClearedAt?: string;
  deliveredAt?: string;
  totalLandedCost: number;
  events: ShipmentEvent[];
  createdAt: string;
}

export const SHIPMENT_STATUS_CONFIG: Record<
  ShipmentStatus,
  { label: string; color: string; bgColor: string }
> = {
  BOOKED: { label: "Booked", color: "text-caygo-blue", bgColor: "bg-caygo-blue-light" },
  PICKED_UP: { label: "Picked Up", color: "text-caygo-blue", bgColor: "bg-caygo-blue-light" },
  IN_TRANSIT: { label: "In Transit", color: "text-ocean-surface", bgColor: "bg-ocean-foam" },
  AT_PORT: { label: "At Port", color: "text-caygo-yellow", bgColor: "bg-caygo-yellow-light" },
  IN_CUSTOMS: { label: "In Customs", color: "text-caygo-orange", bgColor: "bg-caygo-orange-light" },
  CUSTOMS_CLEARED: { label: "Cleared", color: "text-success", bgColor: "bg-success-light" },
  INTER_ISLAND_TRANSIT: { label: "Inter-Island", color: "text-ocean-surface", bgColor: "bg-ocean-foam" },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", color: "text-caygo-blue", bgColor: "bg-caygo-blue-light" },
  DELIVERED: { label: "Delivered", color: "text-success", bgColor: "bg-success-light" },
  EXCEPTION: { label: "Exception", color: "text-caygo-red", bgColor: "bg-danger-light" },
};
