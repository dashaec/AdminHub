import type { IslandInfo } from "@/types/map";

export const BAHAMAS_ISLANDS: IslandInfo[] = [
  {
    id: "new-providence",
    name: "New Providence (Nassau)",
    lat: 25.0343,
    lng: -77.3963,
    port: "NASSAU",
    population: 274400,
    description: "Capital island and main commercial hub. Primary port of entry for most imports.",
  },
  {
    id: "grand-bahama",
    name: "Grand Bahama (Freeport)",
    lat: 26.6333,
    lng: -78.5000,
    port: "FREEPORT",
    population: 51756,
    description: "Second largest city. Major freeport and industrial zone.",
  },
  {
    id: "abaco",
    name: "Abaco",
    lat: 26.3500,
    lng: -77.1500,
    port: "MARSH_HARBOUR",
    population: 17224,
    description: "Known for boating and fishing. Growing commercial center.",
  },
  {
    id: "eleuthera",
    name: "Eleuthera",
    lat: 25.0500,
    lng: -76.3000,
    port: "GOVERNORS_HARBOUR",
    population: 11165,
    description: "Long, narrow island known for pink sand beaches and pineapple farms.",
  },
  {
    id: "exuma",
    name: "Exuma",
    lat: 23.6167,
    lng: -75.7667,
    port: "GEORGE_TOWN",
    population: 7314,
    description: "365 cays. Tourism and boating hub. Growing hospitality sector.",
  },
  {
    id: "andros",
    name: "Andros",
    lat: 24.7000,
    lng: -78.0000,
    port: "FRESH_CREEK",
    population: 7386,
    description: "Largest island. Known for bonefishing and the Andros Barrier Reef.",
  },
  {
    id: "long-island",
    name: "Long Island",
    lat: 23.1500,
    lng: -75.1000,
    port: "CLARENCE_TOWN",
    population: 3094,
    description: "Known for Dean's Blue Hole. Agriculture and fishing community.",
  },
  {
    id: "cat-island",
    name: "Cat Island",
    lat: 24.3000,
    lng: -75.5500,
    port: "ARTHURS_TOWN",
    population: 1647,
    description: "Highest point in The Bahamas. Rich cultural heritage.",
  },
  {
    id: "bimini",
    name: "Bimini",
    lat: 25.7167,
    lng: -79.2667,
    port: "ALICE_TOWN",
    population: 1988,
    description: "Closest island to the US mainland. Popular with sport fishermen.",
  },
  {
    id: "inagua",
    name: "Inagua",
    lat: 21.0667,
    lng: -73.3333,
    port: "MATTHEW_TOWN",
    population: 913,
    description: "Southernmost island. Home to Morton Salt and flamingo sanctuary.",
  },
];

export function getIslandById(id: string): IslandInfo | undefined {
  return BAHAMAS_ISLANDS.find((island) => island.id === id);
}

export function getIslandByPort(port: string): IslandInfo | undefined {
  return BAHAMAS_ISLANDS.find((island) => island.port === port);
}
