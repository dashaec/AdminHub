export interface DemoNotification {
  id: string;
  type: "shipment" | "consolidation" | "weather" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

/**
 * Demo notifications for Caygo platform.
 * 10 realistic notifications with a mix of types, read/unread states,
 * and recent timestamps around March 2026.
 */
export const DEMO_NOTIFICATIONS: DemoNotification[] = [
  {
    id: "ntf_001",
    type: "shipment",
    title: "Customs Hold — CYG-265738",
    message:
      "Your electronics shipment is held at Nassau customs for valuation review. Please upload proof-of-purchase documents to expedite clearance.",
    timestamp: "2026-03-15T14:22:00Z",
    read: false,
    actionUrl: "/shipments/shp_006",
  },
  {
    id: "ntf_002",
    type: "consolidation",
    title: "Abaco Pool 93% Full — Last Spots",
    message:
      "The Abaco Mixed Goods Pool (March 19-22) is nearly full. Only 2.3 CBM remaining. Reserve your space before it closes.",
    timestamp: "2026-03-15T11:05:00Z",
    read: false,
    actionUrl: "/trade-engine?consolidation=csl_003",
  },
  {
    id: "ntf_003",
    type: "shipment",
    title: "Shipment Delivered — CYG-384719",
    message:
      "Your Samsung TVs shipment has been delivered to Island Electronics, Bay Street, Nassau. Signed by M. Thompson.",
    timestamp: "2026-03-14T11:45:00Z",
    read: true,
    actionUrl: "/shipments/shp_001",
  },
  {
    id: "ntf_004",
    type: "weather",
    title: "Tropical Storm Advisory — Central Bahamas",
    message:
      "Tropical disturbance expected to bring 6-8ft seas to Exuma Sound and Eleuthera channel March 18-20. Inter-island freight may experience delays.",
    timestamp: "2026-03-14T09:30:00Z",
    read: false,
  },
  {
    id: "ntf_005",
    type: "consolidation",
    title: "Nassau Auto Parts Pool Confirmed",
    message:
      "The Nassau Auto Parts Consolidation (March 17-19) is fully booked and confirmed for departure. Container sealed at Jacksonville. Estimated savings: 31%.",
    timestamp: "2026-03-13T16:00:00Z",
    read: true,
    actionUrl: "/trade-engine?consolidation=csl_005",
  },
  {
    id: "ntf_006",
    type: "shipment",
    title: "Arrived at Port — CYG-418596",
    message:
      "Your restaurant equipment shipment has arrived at Arawak Port, Nassau. Customs documentation is being reviewed.",
    timestamp: "2026-03-13T08:30:00Z",
    read: true,
    actionUrl: "/shipments/shp_005",
  },
  {
    id: "ntf_007",
    type: "system",
    title: "New Feature: Duty Rate Estimator",
    message:
      "Caygo now supports over 200 HS codes in the Trade Engine. Get instant landed-cost estimates for electronics, building materials, food & beverage, and more.",
    timestamp: "2026-03-12T10:00:00Z",
    read: true,
  },
  {
    id: "ntf_008",
    type: "shipment",
    title: "Customs Cleared — CYG-842910",
    message:
      "Your UK clothing shipment has cleared customs in Nassau. It will be transferred to the next inter-island ferry to Governor's Harbour, Eleuthera.",
    timestamp: "2026-03-14T09:00:00Z",
    read: false,
    actionUrl: "/shipments/shp_007",
  },
  {
    id: "ntf_009",
    type: "consolidation",
    title: "New Pool: Exuma Hospitality Supplies",
    message:
      "A new consolidation pool is open for Exuma-bound hospitality goods departing April 1-5 from Miami. Currently 39% filled — join early for maximum savings.",
    timestamp: "2026-03-11T13:15:00Z",
    read: true,
    actionUrl: "/trade-engine?consolidation=csl_004",
  },
  {
    id: "ntf_010",
    type: "weather",
    title: "All Clear — Northern Bahamas Seas Subsiding",
    message:
      "Seas returning to 2-4ft in the Northeast Providence Channel and Abaco waters. Shipping schedules expected to resume on time.",
    timestamp: "2026-03-10T07:00:00Z",
    read: true,
  },
];
