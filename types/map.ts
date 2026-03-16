export interface PortInfo {
  id: string;
  lat: number;
  lng: number;
  name: string;
  island?: string;
  country: string;
  type: "origin" | "destination" | "transship";
}

export interface IslandInfo {
  id: string;
  name: string;
  lat: number;
  lng: number;
  port: string;
  population: number;
  description: string;
  imageUrl?: string;
}

export interface RouteInfo {
  id: string;
  originPort: string;
  destinationPort: string;
  carrier: string;
  transitDays: number;
  frequency: string;
  costPerCBM: number;
  costPerKG: number;
  minCharge: number;
  routeType: "OCEAN_DIRECT" | "OCEAN_WITH_TRANSSHIP" | "AIR" | "INTER_ISLAND_MAILBOAT" | "INTER_ISLAND_FREIGHT";
  waypoints: [number, number][];
  isActive: boolean;
}
