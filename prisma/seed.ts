import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// ============ Top 50 HS codes from Bahamas Duty Schedule ============
const HS_CODES = [
  { code: "0201.10", description: "Carcasses of bovine animals, fresh/chilled", chapter: 1, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "0207.14", description: "Chicken cuts and offal, frozen", chapter: 2, dutyRate: 0.05, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "0303.11", description: "Salmon, frozen", chapter: 3, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "0306.17", description: "Shrimp and prawns, frozen", chapter: 3, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "0401.10", description: "Milk, fat content <= 1%", chapter: 4, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "0406.10", description: "Fresh cheese", chapter: 4, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "0701.90", description: "Potatoes, fresh/chilled", chapter: 7, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "0702.00", description: "Tomatoes, fresh/chilled", chapter: 7, dutyRate: 0.05, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "0901.21", description: "Coffee, roasted, not decaffeinated", chapter: 9, dutyRate: 0.15, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "1006.30", description: "Rice, semi-milled or wholly milled", chapter: 10, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "1101.00", description: "Wheat or meslin flour", chapter: 11, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "1509.10", description: "Olive oil, virgin", chapter: 15, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "1701.99", description: "Sugar, refined", chapter: 17, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "2201.10", description: "Mineral water", chapter: 22, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "2202.10", description: "Soft drinks, sweetened", chapter: 22, dutyRate: 0.35, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "2203.00", description: "Beer made from malt", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND" as const, exciseRate: 0.75, isExempt: false },
  { code: "2204.21", description: "Wine, in containers <= 2L", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND" as const, exciseRate: 2.50, isExempt: false },
  { code: "2208.20", description: "Brandy/grape spirits", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND" as const, exciseRate: 12.00, isExempt: false },
  { code: "2208.30", description: "Whisky", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND" as const, exciseRate: 12.00, isExempt: false },
  { code: "2208.40", description: "Rum and tafia", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND" as const, exciseRate: 10.00, isExempt: false },
  { code: "2402.20", description: "Cigarettes", chapter: 24, dutyRate: 0.35, dutyType: "COMPOUND" as const, exciseRate: 0.10, isExempt: false },
  { code: "2523.29", description: "Portland cement", chapter: 25, dutyRate: 0.05, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "2710.12", description: "Gasoline", chapter: 27, dutyRate: 0, dutyType: "SPECIFIC" as const, exciseRate: 0, isExempt: false },
  { code: "3004.90", description: "Other medicaments, packaged for retail", chapter: 30, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "3305.10", description: "Shampoos", chapter: 33, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "3402.20", description: "Cleaning preparations, packaged for retail", chapter: 34, dutyRate: 0.20, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "3917.32", description: "PVC pipes and fittings", chapter: 39, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "4407.10", description: "Lumber, coniferous", chapter: 44, dutyRate: 0.05, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "4818.10", description: "Toilet paper", chapter: 48, dutyRate: 0.15, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "6109.10", description: "T-shirts, singlets, cotton", chapter: 61, dutyRate: 0.20, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "6203.42", description: "Men's trousers, cotton", chapter: 62, dutyRate: 0.20, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "6404.11", description: "Sports footwear, textile", chapter: 64, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "6907.21", description: "Ceramic tiles, absorption <= 0.5%", chapter: 69, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "7210.41", description: "Galvanized steel sheets, corrugated", chapter: 72, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "7213.10", description: "Hot-rolled bars, concrete reinforcing", chapter: 72, dutyRate: 0.05, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "7323.93", description: "Stainless steel table/kitchen articles", chapter: 73, dutyRate: 0.20, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8415.10", description: "Air conditioning units, window/wall type", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8418.10", description: "Combined refrigerator-freezers", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8443.31", description: "Printers (combined print/copy/scan)", chapter: 84, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8450.11", description: "Washing machines, fully-automatic", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8471.30", description: "Laptop computers", chapter: 84, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8517.13", description: "Smartphones", chapter: 85, dutyRate: 0.15, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8528.72", description: "Television sets, color, LCD/LED", chapter: 85, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8528.73", description: "Television sets, color, OLED", chapter: 85, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8541.40", description: "Solar panels/photovoltaic cells", chapter: 85, dutyRate: 0, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: true },
  { code: "8703.23", description: "Motor vehicles, spark-ignition, 1500-3000cc", chapter: 87, dutyRate: 0.65, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "8703.80", description: "Electric vehicles", chapter: 87, dutyRate: 0.10, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "9401.61", description: "Upholstered seats, wooden frame", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "9403.40", description: "Wooden kitchen furniture", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
  { code: "9404.21", description: "Mattresses, cellular rubber/plastics", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM" as const, exciseRate: 0, isExempt: false },
];

async function main() {
  console.log("Seeding database...\n");

  // ─── 1. Seed HS Codes ───
  console.log("Seeding HS codes...");
  for (const hs of HS_CODES) {
    await prisma.hSCode.upsert({
      where: { code: hs.code },
      update: {
        description: hs.description,
        chapter: hs.chapter,
        dutyRate: hs.dutyRate,
        dutyType: hs.dutyType,
        exciseRate: hs.exciseRate,
        isExempt: hs.isExempt,
        heading: hs.code.split(".")[0],
      },
      create: {
        code: hs.code,
        description: hs.description,
        chapter: hs.chapter,
        heading: hs.code.split(".")[0],
        dutyRate: hs.dutyRate,
        dutyType: hs.dutyType,
        exciseRate: hs.exciseRate,
        isExempt: hs.isExempt,
      },
    });
  }
  console.log(`  -> ${HS_CODES.length} HS codes seeded.\n`);

  // ─── 2. Demo User ───
  console.log("Seeding demo user...");
  const hashedPassword = await bcrypt.hash("demo123", 12);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@caygo.bs" },
    update: {
      name: "Demo User",
      hashedPassword,
      onboardingDone: true,
    },
    create: {
      email: "demo@caygo.bs",
      name: "Demo User",
      hashedPassword,
      onboardingDone: true,
    },
  });
  console.log(`  -> Demo user: ${demoUser.email} (id: ${demoUser.id})\n`);

  // ─── 3. Demo Business ───
  console.log("Seeding demo business...");
  await prisma.business.upsert({
    where: { userId: demoUser.id },
    update: {
      businessName: "Island Electronics Ltd.",
      businessType: "RETAILER",
      island: "New Providence",
      address: "Bay Street, Nassau, Bahamas",
      phone: "+1 242-555-0100",
      importFrequency: "WEEKLY",
      primaryGoods: ["Electronics", "Appliances", "Smart Home"],
    },
    create: {
      userId: demoUser.id,
      businessName: "Island Electronics Ltd.",
      businessType: "RETAILER",
      island: "New Providence",
      address: "Bay Street, Nassau, Bahamas",
      phone: "+1 242-555-0100",
      importFrequency: "WEEKLY",
      primaryGoods: ["Electronics", "Appliances", "Smart Home"],
    },
  });
  console.log("  -> Demo business created.\n");

  // ─── 4. Demo Trade Quotes (needed for shipments) ───
  console.log("Seeding demo trade quotes and shipments...");

  const tvHsCode = await prisma.hSCode.findUnique({ where: { code: "8528.73" } });
  const cementHsCode = await prisma.hSCode.findUnique({ where: { code: "2523.29" } });
  const wineHsCode = await prisma.hSCode.findUnique({ where: { code: "2204.21" } });
  const laptopHsCode = await prisma.hSCode.findUnique({ where: { code: "8471.30" } });

  // Quote & Shipment 1: Samsung TVs — DELIVERED
  const quote1 = await prisma.tradeQuote.upsert({
    where: { id: "seed_quote_001" },
    update: {},
    create: {
      id: "seed_quote_001",
      userId: demoUser.id,
      status: "CONVERTED_TO_SHIPMENT",
      productDescription: "Samsung 65\" Crystal UHD 4K Smart TVs",
      hsCodeId: tvHsCode?.id ?? null,
      quantity: 20,
      unitValue: 550,
      totalProductValue: 11000,
      originCountry: "United States",
      originCity: "Miami",
      originPort: "Miami, FL",
      destinationIsland: "New Providence",
      destinationPort: "NASSAU",
      cifValue: 12100,
      shippingCost: 850,
      insuranceCost: 250,
      customsDuty: 3025,
      vatAmount: 1815,
      totalLandedCost: 18750,
      perUnitLandedCost: 937.50,
    },
  });

  await prisma.shipment.upsert({
    where: { trackingNumber: "CYG-SEED-001" },
    update: {},
    create: {
      userId: demoUser.id,
      tradeQuoteId: quote1.id,
      trackingNumber: "CYG-SEED-001",
      status: "DELIVERED",
      originPort: "Miami, FL",
      destinationPort: "NASSAU",
      carrier: "Tropical Shipping",
      vesselName: "MV Tropic Sun",
      departureDate: new Date("2026-02-18T06:00:00Z"),
      arrivalDate: new Date("2026-02-21T08:15:00Z"),
      customsClearedAt: new Date("2026-02-22T10:30:00Z"),
      deliveredAt: new Date("2026-02-23T11:45:00Z"),
      events: {
        create: [
          { status: "BOOKED", location: "Miami, FL", description: "Shipment booked with Tropical Shipping.", timestamp: new Date("2026-02-15T09:00:00Z") },
          { status: "PICKED_UP", location: "Miami, FL", description: "Cargo picked up from Samsung Distribution Center.", timestamp: new Date("2026-02-17T14:30:00Z") },
          { status: "IN_TRANSIT", location: "Atlantic Ocean", description: "Vessel MV Tropic Sun departed Port of Miami.", timestamp: new Date("2026-02-18T06:00:00Z") },
          { status: "AT_PORT", location: "Nassau, Bahamas", description: "Arrived at Arawak Port, Nassau.", timestamp: new Date("2026-02-21T08:15:00Z") },
          { status: "IN_CUSTOMS", location: "Nassau, Bahamas", description: "Customs declaration submitted. Duty assessed at 25%.", timestamp: new Date("2026-02-21T11:00:00Z") },
          { status: "CUSTOMS_CLEARED", location: "Nassau, Bahamas", description: "Customs duties paid and clearance granted.", timestamp: new Date("2026-02-22T10:30:00Z") },
          { status: "DELIVERED", location: "Nassau, Bahamas", description: "Delivered to Island Electronics, Bay Street.", timestamp: new Date("2026-02-23T11:45:00Z") },
        ],
      },
    },
  });
  console.log("  -> Shipment 1: Samsung TVs (DELIVERED)");

  // Quote & Shipment 2: Portland Cement — IN_TRANSIT
  const quote2 = await prisma.tradeQuote.upsert({
    where: { id: "seed_quote_002" },
    update: {},
    create: {
      id: "seed_quote_002",
      userId: demoUser.id,
      status: "CONVERTED_TO_SHIPMENT",
      productDescription: "Portland Cement (bulk order)",
      hsCodeId: cementHsCode?.id ?? null,
      quantity: 500,
      unitValue: 12,
      totalProductValue: 6000,
      originCountry: "United States",
      originCity: "Jacksonville",
      originPort: "Jacksonville, FL",
      destinationIsland: "Abaco",
      destinationPort: "MARSH_HARBOUR",
      cifValue: 7200,
      shippingCost: 950,
      insuranceCost: 250,
      customsDuty: 360,
      vatAmount: 432,
      totalLandedCost: 9450,
      perUnitLandedCost: 18.90,
    },
  });

  await prisma.shipment.upsert({
    where: { trackingNumber: "CYG-SEED-002" },
    update: {},
    create: {
      userId: demoUser.id,
      tradeQuoteId: quote2.id,
      trackingNumber: "CYG-SEED-002",
      status: "IN_TRANSIT",
      originPort: "Jacksonville, FL",
      destinationPort: "MARSH_HARBOUR",
      carrier: "United Shipping Co.",
      vesselName: "MV Island Trader",
      departureDate: new Date("2026-03-13T05:30:00Z"),
      events: {
        create: [
          { status: "BOOKED", location: "Jacksonville, FL", description: "Shipment booked. 20ft container reserved.", timestamp: new Date("2026-03-10T08:00:00Z") },
          { status: "PICKED_UP", location: "Jacksonville, FL", description: "Materials loaded from supply depot.", timestamp: new Date("2026-03-12T13:00:00Z") },
          { status: "IN_TRANSIT", location: "Atlantic Ocean", description: "Vessel departed JAXPORT. ETA Marsh Harbour: March 17.", timestamp: new Date("2026-03-13T05:30:00Z") },
        ],
      },
    },
  });
  console.log("  -> Shipment 2: Portland Cement (IN_TRANSIT)");

  // Quote & Shipment 3: Wine — IN_CUSTOMS
  const quote3 = await prisma.tradeQuote.upsert({
    where: { id: "seed_quote_003" },
    update: {},
    create: {
      id: "seed_quote_003",
      userId: demoUser.id,
      status: "CONVERTED_TO_SHIPMENT",
      productDescription: "California Red & White Wines (120 bottles)",
      hsCodeId: wineHsCode?.id ?? null,
      quantity: 120,
      unitValue: 35,
      totalProductValue: 4200,
      originCountry: "United States",
      originCity: "Fort Lauderdale",
      originPort: "Fort Lauderdale, FL",
      destinationIsland: "New Providence",
      destinationPort: "NASSAU",
      cifValue: 4800,
      shippingCost: 450,
      insuranceCost: 150,
      customsDuty: 2160,
      vatAmount: 1296,
      exciseTax: 300,
      totalLandedCost: 9840,
      perUnitLandedCost: 82.00,
    },
  });

  await prisma.shipment.upsert({
    where: { trackingNumber: "CYG-SEED-003" },
    update: {},
    create: {
      userId: demoUser.id,
      tradeQuoteId: quote3.id,
      trackingNumber: "CYG-SEED-003",
      status: "IN_CUSTOMS",
      originPort: "Fort Lauderdale, FL",
      destinationPort: "NASSAU",
      carrier: "Tropical Shipping",
      vesselName: "MV Tropic Sun",
      departureDate: new Date("2026-03-08T06:00:00Z"),
      arrivalDate: new Date("2026-03-11T09:00:00Z"),
      events: {
        create: [
          { status: "BOOKED", location: "Fort Lauderdale, FL", description: "Shipment booked. Wine pallets scheduled.", timestamp: new Date("2026-03-05T10:00:00Z") },
          { status: "PICKED_UP", location: "Fort Lauderdale, FL", description: "Picked up from Southern Wine & Spirits.", timestamp: new Date("2026-03-07T11:30:00Z") },
          { status: "IN_TRANSIT", location: "Atlantic Ocean", description: "Departed Port Everglades.", timestamp: new Date("2026-03-08T06:00:00Z") },
          { status: "AT_PORT", location: "Nassau, Bahamas", description: "Arrived Arawak Port, Nassau.", timestamp: new Date("2026-03-11T09:00:00Z") },
          { status: "IN_CUSTOMS", location: "Nassau, Bahamas", description: "Held for excise tax assessment on alcohol imports.", timestamp: new Date("2026-03-11T14:00:00Z") },
        ],
      },
    },
  });
  console.log("  -> Shipment 3: Wine (IN_CUSTOMS)");

  // Quote & Shipment 4: Laptops — BOOKED
  const quote4 = await prisma.tradeQuote.upsert({
    where: { id: "seed_quote_004" },
    update: {},
    create: {
      id: "seed_quote_004",
      userId: demoUser.id,
      status: "CONVERTED_TO_SHIPMENT",
      productDescription: "Apple MacBook Pro M4 laptops (15 units)",
      hsCodeId: laptopHsCode?.id ?? null,
      quantity: 15,
      unitValue: 2200,
      totalProductValue: 33000,
      originCountry: "United States",
      originCity: "Miami",
      originPort: "Miami, FL",
      destinationIsland: "New Providence",
      destinationPort: "NASSAU",
      cifValue: 35000,
      shippingCost: 1500,
      insuranceCost: 500,
      customsDuty: 3500,
      vatAmount: 2100,
      totalLandedCost: 43200,
      perUnitLandedCost: 2880.00,
    },
  });

  await prisma.shipment.upsert({
    where: { trackingNumber: "CYG-SEED-004" },
    update: {},
    create: {
      userId: demoUser.id,
      tradeQuoteId: quote4.id,
      trackingNumber: "CYG-SEED-004",
      status: "BOOKED",
      originPort: "Miami, FL",
      destinationPort: "NASSAU",
      carrier: "Seaboard Marine",
      vesselName: "MV Seaboard Explorer",
      departureDate: new Date("2026-03-22T06:00:00Z"),
      events: {
        create: [
          { status: "BOOKED", location: "Miami, FL", description: "Shipment booked with Seaboard Marine. Scheduled departure March 22.", timestamp: new Date("2026-03-16T14:00:00Z") },
        ],
      },
    },
  });
  console.log("  -> Shipment 4: MacBook Pros (BOOKED)\n");

  // ─── 5. Demo Consolidation Groups ───
  console.log("Seeding consolidation groups...");

  await prisma.consolidationGroup.upsert({
    where: { id: "seed_consol_001" },
    update: {},
    create: {
      id: "seed_consol_001",
      originPort: "Miami, FL",
      destinationPort: "NASSAU",
      departureWindow: new Date("2026-03-24T00:00:00Z"),
      containerType: "40ft",
      currentVolumeCBM: 59.4,
      maxVolumeCBM: 67.5,
      currentWeightKG: 12500,
      maxWeightKG: 28000,
      estimatedSavings: 28,
      status: "FILLING",
      memberCount: 5,
    },
  });
  console.log("  -> Consolidation 1: Miami Electronics Pool (FILLING)");

  await prisma.consolidationGroup.upsert({
    where: { id: "seed_consol_002" },
    update: {},
    create: {
      id: "seed_consol_002",
      originPort: "Fort Lauderdale, FL",
      destinationPort: "FREEPORT",
      departureWindow: new Date("2026-03-26T00:00:00Z"),
      containerType: "40ft",
      currentVolumeCBM: 41.8,
      maxVolumeCBM: 67.5,
      currentWeightKG: 18200,
      maxWeightKG: 28000,
      estimatedSavings: 22,
      status: "OPEN",
      memberCount: 3,
    },
  });
  console.log("  -> Consolidation 2: Freeport Building Materials (OPEN)");

  await prisma.consolidationGroup.upsert({
    where: { id: "seed_consol_003" },
    update: {},
    create: {
      id: "seed_consol_003",
      originPort: "Jacksonville, FL",
      destinationPort: "NASSAU",
      departureWindow: new Date("2026-03-17T00:00:00Z"),
      containerType: "20ft",
      currentVolumeCBM: 33.0,
      maxVolumeCBM: 33.0,
      currentWeightKG: 14000,
      maxWeightKG: 18000,
      estimatedSavings: 31,
      status: "FULL",
      memberCount: 4,
    },
  });
  console.log("  -> Consolidation 3: Nassau Auto Parts (FULL)\n");

  console.log("Seeding complete!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
