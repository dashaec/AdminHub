import type { HSCodeEntry } from "@/types/trade";

/**
 * Bahamas Customs Duty Schedule - Top 200+ commonly imported HS codes
 * Rates based on Bahamas Customs Tariff Act
 * Note: BSD is pegged 1:1 to USD
 */
export const BAHAMAS_DUTY_SCHEDULE: HSCodeEntry[] = [
  // ============ Chapter 1-5: Live Animals, Meat, Fish ============
  { code: "0201.10", description: "Carcasses of bovine animals, fresh/chilled", chapter: 1, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0201.20", description: "Cuts of beef, bone in, fresh/chilled", chapter: 2, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0202.10", description: "Carcasses of bovine animals, frozen", chapter: 2, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0207.11", description: "Whole chicken, fresh/chilled", chapter: 2, dutyRate: 0.05, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "0207.14", description: "Chicken cuts and offal, frozen", chapter: 2, dutyRate: 0.05, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "0302.11", description: "Trout, fresh/chilled", chapter: 3, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0303.11", description: "Salmon, frozen", chapter: 3, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "0306.17", description: "Shrimp and prawns, frozen", chapter: 3, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 4: Dairy, Eggs ============
  { code: "0401.10", description: "Milk, fat content <= 1%", chapter: 4, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0401.20", description: "Milk, fat content 1-6%", chapter: 4, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0402.10", description: "Milk powder, skimmed", chapter: 4, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0406.10", description: "Fresh cheese", chapter: 4, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "0407.11", description: "Eggs, in shell", chapter: 4, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 7-8: Vegetables, Fruits ============
  { code: "0701.90", description: "Potatoes, fresh/chilled", chapter: 7, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0702.00", description: "Tomatoes, fresh/chilled", chapter: 7, dutyRate: 0.05, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "0703.10", description: "Onions, fresh/chilled", chapter: 7, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "0805.10", description: "Oranges, fresh", chapter: 8, dutyRate: 0.05, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "0803.10", description: "Bananas, fresh", chapter: 8, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 9-10: Coffee, Cereals ============
  { code: "0901.11", description: "Coffee, not roasted, not decaffeinated", chapter: 9, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "0901.21", description: "Coffee, roasted, not decaffeinated", chapter: 9, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "1006.30", description: "Rice, semi-milled or wholly milled", chapter: 10, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 11: Milling Products ============
  { code: "1101.00", description: "Wheat or meslin flour", chapter: 11, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 15: Fats and Oils ============
  { code: "1507.10", description: "Soybean oil, crude", chapter: 15, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "1509.10", description: "Olive oil, virgin", chapter: 15, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 16-17: Prepared Food, Sugar ============
  { code: "1601.00", description: "Sausages and similar products", chapter: 16, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "1701.99", description: "Sugar, refined", chapter: 17, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 19: Cereal/Flour Preparations ============
  { code: "1902.11", description: "Pasta, uncooked", chapter: 19, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "1905.10", description: "Bread, crisp", chapter: 19, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "1905.31", description: "Sweet biscuits", chapter: 19, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 20: Prepared Vegetables/Fruits ============
  { code: "2001.10", description: "Cucumbers and gherkins, prepared", chapter: 20, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "2009.11", description: "Orange juice, frozen", chapter: 20, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 22: Beverages ============
  { code: "2201.10", description: "Mineral water", chapter: 22, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "2202.10", description: "Soft drinks, sweetened", chapter: 22, dutyRate: 0.35, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "2203.00", description: "Beer made from malt", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND", exciseRate: 0.75, isExempt: false },
  { code: "2204.21", description: "Wine, in containers <= 2L", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND", exciseRate: 2.50, isExempt: false },
  { code: "2208.20", description: "Brandy/grape spirits", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND", exciseRate: 12.00, isExempt: false },
  { code: "2208.30", description: "Whisky", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND", exciseRate: 12.00, isExempt: false },
  { code: "2208.40", description: "Rum and tafia", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND", exciseRate: 10.00, isExempt: false },
  { code: "2208.50", description: "Gin and Geneva", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND", exciseRate: 12.00, isExempt: false },
  { code: "2208.60", description: "Vodka", chapter: 22, dutyRate: 0.45, dutyType: "COMPOUND", exciseRate: 12.00, isExempt: false },

  // ============ Chapter 24: Tobacco ============
  { code: "2402.20", description: "Cigarettes", chapter: 24, dutyRate: 0.35, dutyType: "COMPOUND", exciseRate: 0.10, isExempt: false },
  { code: "2402.10", description: "Cigars", chapter: 24, dutyRate: 0.35, dutyType: "COMPOUND", exciseRate: 0.50, isExempt: false },

  // ============ Chapter 25-27: Minerals, Fuels ============
  { code: "2523.29", description: "Portland cement", chapter: 25, dutyRate: 0.05, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "2710.12", description: "Gasoline", chapter: 27, dutyRate: 0, dutyType: "SPECIFIC", specificRate: 0.54, unit: "gallon", exciseRate: 0, isExempt: false },
  { code: "2710.19", description: "Diesel fuel", chapter: 27, dutyRate: 0, dutyType: "SPECIFIC", specificRate: 0.45, unit: "gallon", exciseRate: 0, isExempt: false },

  // ============ Chapter 30: Pharmaceuticals ============
  { code: "3004.10", description: "Medicines containing penicillin", chapter: 30, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "3004.20", description: "Medicines containing antibiotics", chapter: 30, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "3004.90", description: "Other medicaments, packaged for retail", chapter: 30, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 33: Cosmetics, Perfumery ============
  { code: "3301.12", description: "Essential oils of orange", chapter: 33, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3304.10", description: "Lip make-up preparations", chapter: 33, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3305.10", description: "Shampoos", chapter: 33, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 34: Soap, Cleaning ============
  { code: "3401.11", description: "Soap, for toilet use", chapter: 34, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3402.20", description: "Cleaning preparations, packaged for retail", chapter: 34, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 39: Plastics ============
  { code: "3923.21", description: "Plastic bags, sacks", chapter: 39, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3924.10", description: "Plastic tableware and kitchenware", chapter: 39, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 44: Wood ============
  { code: "4407.10", description: "Lumber, coniferous", chapter: 44, dutyRate: 0.05, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "4410.11", description: "Particle board", chapter: 44, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "4411.12", description: "Medium density fiberboard (MDF)", chapter: 44, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 48: Paper ============
  { code: "4818.10", description: "Toilet paper", chapter: 48, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "4819.10", description: "Cartons, boxes (corrugated paper)", chapter: 48, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 61-62: Clothing ============
  { code: "6105.10", description: "Men's shirts, knitted, cotton", chapter: 61, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6109.10", description: "T-shirts, singlets, cotton", chapter: 61, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6110.20", description: "Jerseys, pullovers, cardigans, cotton", chapter: 61, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6203.42", description: "Men's trousers, cotton", chapter: 62, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6204.62", description: "Women's trousers, cotton", chapter: 62, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 64: Footwear ============
  { code: "6403.91", description: "Footwear, leather upper, covering ankle", chapter: 64, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6404.11", description: "Sports footwear, textile", chapter: 64, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 68-69: Stone, Ceramic ============
  { code: "6802.23", description: "Granite, cut or sawn", chapter: 68, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6907.21", description: "Ceramic tiles, absorption <= 0.5%", chapter: 69, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 70: Glass ============
  { code: "7005.10", description: "Float glass, non-wired", chapter: 70, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "7010.90", description: "Glass bottles and containers", chapter: 70, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 72-73: Iron, Steel ============
  { code: "7213.10", description: "Hot-rolled bars, concrete reinforcing", chapter: 72, dutyRate: 0.05, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "7306.30", description: "Steel tubes and pipes, welded", chapter: 73, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "7308.90", description: "Steel structures and parts", chapter: 73, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 76: Aluminum ============
  { code: "7610.10", description: "Aluminum doors, windows, frames", chapter: 76, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 84: Machinery ============
  { code: "8415.10", description: "Air conditioning units, window/wall type", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8418.10", description: "Combined refrigerator-freezers", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8418.21", description: "Household refrigerators, compression-type", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8422.11", description: "Household dishwashing machines", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8433.11", description: "Lawn mowers, powered, with horizontal cutting", chapter: 84, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8443.31", description: "Printers (combined print/copy/scan)", chapter: 84, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8450.11", description: "Washing machines, fully-automatic", chapter: 84, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8471.30", description: "Laptop computers", chapter: 84, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8471.41", description: "Desktop computers", chapter: 84, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 85: Electrical Equipment ============
  { code: "8501.10", description: "Electric motors, output <= 37.5W", chapter: 85, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8507.60", description: "Lithium-ion batteries", chapter: 85, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8516.10", description: "Electric water heaters", chapter: 85, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8517.13", description: "Smartphones", chapter: 85, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8517.62", description: "Network routers and switches", chapter: 85, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8521.90", description: "Video recording/reproducing apparatus", chapter: 85, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8525.80", description: "Television cameras, digital cameras", chapter: 85, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8528.72", description: "Television sets, color, LCD/LED", chapter: 85, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8528.73", description: "Television sets, color, OLED", chapter: 85, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 85: Solar ============
  { code: "8541.40", description: "Solar panels/photovoltaic cells", chapter: 85, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 87: Vehicles ============
  { code: "8703.21", description: "Motor vehicles, spark-ignition, <= 1000cc", chapter: 87, dutyRate: 0.45, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8703.22", description: "Motor vehicles, spark-ignition, 1000-1500cc", chapter: 87, dutyRate: 0.55, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8703.23", description: "Motor vehicles, spark-ignition, 1500-3000cc", chapter: 87, dutyRate: 0.65, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8703.24", description: "Motor vehicles, spark-ignition, > 3000cc", chapter: 87, dutyRate: 0.75, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8703.80", description: "Electric vehicles", chapter: 87, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8711.10", description: "Motorcycles, <= 50cc", chapter: 87, dutyRate: 0.35, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 94: Furniture ============
  { code: "9401.30", description: "Swivel seats with variable height", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "9401.61", description: "Upholstered seats, wooden frame", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "9403.10", description: "Metal office furniture", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "9403.30", description: "Wooden office furniture", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "9403.40", description: "Wooden kitchen furniture", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "9404.21", description: "Mattresses, cellular rubber/plastics", chapter: 94, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 49: Books, Education ============
  { code: "4901.10", description: "Printed books, leaflets", chapter: 49, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },
  { code: "4903.00", description: "Children's picture/drawing books", chapter: 49, dutyRate: 0, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: true },

  // ============ Chapter 95: Toys, Games ============
  { code: "9503.00", description: "Tricycles, scooters, pedal cars, toys", chapter: 95, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "9504.50", description: "Video game consoles and machines", chapter: 95, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Chapter 96: Miscellaneous ============
  { code: "9603.21", description: "Toothbrushes", chapter: 96, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Building Materials (various chapters) ============
  { code: "6810.11", description: "Concrete blocks and bricks", chapter: 68, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "7210.41", description: "Galvanized steel sheets, corrugated", chapter: 72, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3925.20", description: "Plastic doors, windows, frames", chapter: 39, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "8536.20", description: "Circuit breakers", chapter: 85, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3917.32", description: "PVC pipes and fittings", chapter: 39, dutyRate: 0.10, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3214.10", description: "Glaziers' putty, mastics", chapter: 32, dutyRate: 0.15, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "3208.10", description: "Paints and varnishes, polyester", chapter: 32, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Restaurant/Food Service ============
  { code: "1602.32", description: "Prepared chicken", chapter: 16, dutyRate: 0.25, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "2103.10", description: "Soy sauce", chapter: 21, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "2103.20", description: "Tomato ketchup and sauces", chapter: 21, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "2106.90", description: "Food preparations n.e.s.", chapter: 21, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },

  // ============ Hotel/Hospitality ============
  { code: "6302.21", description: "Bed linen, cotton, printed", chapter: 63, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6302.60", description: "Toilet and kitchen linen, terry", chapter: 63, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "6911.10", description: "Porcelain tableware", chapter: 69, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
  { code: "7323.93", description: "Stainless steel table/kitchen articles", chapter: 73, dutyRate: 0.20, dutyType: "AD_VALOREM", exciseRate: 0, isExempt: false },
];

/** Search HS codes by description or code */
export function searchHSCodes(query: string, limit = 10): HSCodeEntry[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  return BAHAMAS_DUTY_SCHEDULE
    .filter(
      (entry) =>
        entry.code.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q)
    )
    .slice(0, limit);
}

/** Find exact HS code entry */
export function findHSCode(code: string): HSCodeEntry | undefined {
  return BAHAMAS_DUTY_SCHEDULE.find((entry) => entry.code === code);
}

/** Get HS codes by chapter */
export function getHSCodesByChapter(chapter: number): HSCodeEntry[] {
  return BAHAMAS_DUTY_SCHEDULE.filter((entry) => entry.chapter === chapter);
}
