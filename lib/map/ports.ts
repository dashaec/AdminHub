import type { PortInfo } from "@/types/map";

export const PORTS: Record<string, PortInfo> = {
  // US Origin Ports
  MIAMI: {
    id: "MIAMI",
    lat: 25.7743,
    lng: -80.1697,
    name: "PortMiami",
    country: "US",
    type: "origin",
  },
  FT_LAUDERDALE: {
    id: "FT_LAUDERDALE",
    lat: 26.0894,
    lng: -80.1178,
    name: "Port Everglades",
    country: "US",
    type: "origin",
  },
  JACKSONVILLE: {
    id: "JACKSONVILLE",
    lat: 30.3975,
    lng: -81.427,
    name: "JAXPORT",
    country: "US",
    type: "origin",
  },
  HOUSTON: {
    id: "HOUSTON",
    lat: 29.7332,
    lng: -95.0157,
    name: "Port Houston",
    country: "US",
    type: "origin",
  },
  // International Origin Ports
  SHANGHAI: {
    id: "SHANGHAI",
    lat: 31.2304,
    lng: 121.4737,
    name: "Port of Shanghai",
    country: "CN",
    type: "origin",
  },
  SHENZHEN: {
    id: "SHENZHEN",
    lat: 22.5431,
    lng: 114.0579,
    name: "Port of Shenzhen",
    country: "CN",
    type: "origin",
  },
  FELIXSTOWE: {
    id: "FELIXSTOWE",
    lat: 51.9536,
    lng: 1.3511,
    name: "Port of Felixstowe",
    country: "GB",
    type: "origin",
  },

  // Bahamas Destination Ports
  NASSAU: {
    id: "NASSAU",
    lat: 25.0784,
    lng: -77.339,
    name: "Prince George Wharf",
    island: "New Providence",
    country: "BS",
    type: "destination",
  },
  FREEPORT: {
    id: "FREEPORT",
    lat: 26.5285,
    lng: -78.6967,
    name: "Freeport Harbour",
    island: "Grand Bahama",
    country: "BS",
    type: "destination",
  },
  MARSH_HARBOUR: {
    id: "MARSH_HARBOUR",
    lat: 26.5413,
    lng: -77.0636,
    name: "Marsh Harbour",
    island: "Abaco",
    country: "BS",
    type: "destination",
  },
  GOVERNORS_HARBOUR: {
    id: "GOVERNORS_HARBOUR",
    lat: 25.1984,
    lng: -76.2406,
    name: "Governor's Harbour",
    island: "Eleuthera",
    country: "BS",
    type: "destination",
  },
  GEORGE_TOWN: {
    id: "GEORGE_TOWN",
    lat: 23.5162,
    lng: -75.7859,
    name: "George Town",
    island: "Exuma",
    country: "BS",
    type: "destination",
  },
  FRESH_CREEK: {
    id: "FRESH_CREEK",
    lat: 24.7588,
    lng: -77.7625,
    name: "Fresh Creek",
    island: "Andros",
    country: "BS",
    type: "destination",
  },
  CLARENCE_TOWN: {
    id: "CLARENCE_TOWN",
    lat: 23.1006,
    lng: -74.9834,
    name: "Clarence Town",
    island: "Long Island",
    country: "BS",
    type: "destination",
  },
  ARTHURS_TOWN: {
    id: "ARTHURS_TOWN",
    lat: 24.6238,
    lng: -75.6747,
    name: "Arthur's Town",
    island: "Cat Island",
    country: "BS",
    type: "destination",
  },
  ALICE_TOWN: {
    id: "ALICE_TOWN",
    lat: 25.7265,
    lng: -79.2998,
    name: "Alice Town",
    island: "Bimini",
    country: "BS",
    type: "destination",
  },
  MATTHEW_TOWN: {
    id: "MATTHEW_TOWN",
    lat: 20.9497,
    lng: -73.6736,
    name: "Matthew Town",
    island: "Inagua",
    country: "BS",
    type: "destination",
  },
};

export function getPort(id: string): PortInfo | undefined {
  return PORTS[id];
}

export function getOriginPorts(): PortInfo[] {
  return Object.values(PORTS).filter((p) => p.type === "origin");
}

export function getDestinationPorts(): PortInfo[] {
  return Object.values(PORTS).filter((p) => p.type === "destination");
}
