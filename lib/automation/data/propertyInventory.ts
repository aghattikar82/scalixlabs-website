export interface DemoProperty {
  id: string;
  projectName: string;
  location: "Gachibowli" | "Kondapur" | "Kokapet" | "Miyapur" | "Tellapur" | "Other";
  microMarketLabel: string;
  propertyType: "2 BHK" | "3 BHK" | "4 BHK" | "Villa" | "Commercial";
  priceLakhs: number;
  priceDisplay: string;
  availability: "Ready to Move" | "Limited Units Left" | "Under Construction (2027)" | "Pre-Launch";
  shortDescription: string;
  areaSqFt: string;
  isDemoData: true;
}

export interface DemoSalesAgent {
  id: string;
  name: string;
  role: string;
  assignedLocations: string[];
  shift: string;
}

export const DEMO_PROPERTY_INVENTORY: DemoProperty[] = [
  {
    id: "PROP-DEMO-01",
    projectName: "Sample Crestview Heights",
    location: "Gachibowli",
    microMarketLabel: "Gachibowli Financial Corridor",
    propertyType: "3 BHK",
    priceLakhs: 94,
    priceDisplay: "₹94 Lakhs",
    availability: "Limited Units Left",
    shortDescription: "Corner 3 BHK residences near IT corridor with clubhouse access (Demo Inventory).",
    areaSqFt: "1,680 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-02",
    projectName: "Sample Skyline Residency",
    location: "Kondapur",
    microMarketLabel: "Kondapur Central",
    propertyType: "2 BHK",
    priceLakhs: 68,
    priceDisplay: "₹68 Lakhs",
    availability: "Ready to Move",
    shortDescription: "Well-ventilated 2 BHK apartments close to schools and transit hubs (Demo Inventory).",
    areaSqFt: "1,240 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-03",
    projectName: "Sample Horizon Lakefront",
    location: "Kokapet",
    microMarketLabel: "Kokapet Outer Ring Road",
    propertyType: "4 BHK",
    priceLakhs: 145,
    priceDisplay: "₹1.45 Crore",
    availability: "Under Construction (2027)",
    shortDescription: "Spacious 4 BHK sky-residences overlooking landscaped podiums (Demo Inventory).",
    areaSqFt: "2,650 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-04",
    projectName: "Sample Greenbrier Meadows",
    location: "Tellapur",
    microMarketLabel: "Tellapur Villa Enclave",
    propertyType: "Villa",
    priceLakhs: 185,
    priceDisplay: "₹1.85 Crore",
    availability: "Limited Units Left",
    shortDescription: "Gated duplex villas with private garden sit-outs and EV charging bay (Demo Inventory).",
    areaSqFt: "3,200 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-05",
    projectName: "Sample Metro Edge Enclave",
    location: "Miyapur",
    microMarketLabel: "Miyapur Metro Station Road",
    propertyType: "2 BHK",
    priceLakhs: 47,
    priceDisplay: "₹47 Lakhs",
    availability: "Ready to Move",
    shortDescription: "Compact 2 BHK homes designed for first-time buyers near metro connectivity (Demo Inventory).",
    areaSqFt: "1,090 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-06",
    projectName: "Sample Parkside Suites",
    location: "Tellapur",
    microMarketLabel: "Tellapur Expansion Zone",
    propertyType: "2 BHK",
    priceLakhs: 49,
    priceDisplay: "₹49 Lakhs",
    availability: "Under Construction (2027)",
    shortDescription: "Modern 2 BHK apartments in a low-density residential community (Demo Inventory).",
    areaSqFt: "1,150 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-07",
    projectName: "Sample Axis Commerce Hub",
    location: "Gachibowli",
    microMarketLabel: "Gachibowli Main Road",
    propertyType: "Commercial",
    priceLakhs: 128,
    priceDisplay: "₹1.28 Crore",
    availability: "Ready to Move",
    shortDescription: "Grade-A boutique office and retail suite suited for consulting firms (Demo Inventory).",
    areaSqFt: "1,850 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-08",
    projectName: "Sample Veranda Greens",
    location: "Kondapur",
    microMarketLabel: "Kondapur Botanical Park Belt",
    propertyType: "3 BHK",
    priceLakhs: 112,
    priceDisplay: "₹1.12 Crore",
    availability: "Limited Units Left",
    shortDescription: "3 BHK family homes with dedicated study space and 24/7 security (Demo Inventory).",
    areaSqFt: "1,890 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-09",
    projectName: "Sample Westgate Courtyard",
    location: "Kokapet",
    microMarketLabel: "Kokapet Neopolis Vicinity",
    propertyType: "3 BHK",
    priceLakhs: 98,
    priceDisplay: "₹98 Lakhs",
    availability: "Pre-Launch",
    shortDescription: "Contemporary 3 BHK layouts with dual balconies and co-working lounge (Demo Inventory).",
    areaSqFt: "1,760 sq.ft",
    isDemoData: true,
  },
  {
    id: "PROP-DEMO-10",
    projectName: "Sample Meridian Retail Studio",
    location: "Miyapur",
    microMarketLabel: "Miyapur Commercial Plaza",
    propertyType: "Commercial",
    priceLakhs: 48,
    priceDisplay: "₹48 Lakhs",
    availability: "Ready to Move",
    shortDescription: "Compact commercial studio suitable for clinics, boutiques, or offices (Demo Inventory).",
    areaSqFt: "680 sq.ft",
    isDemoData: true,
  },
];

export const DEMO_SALES_AGENTS: DemoSalesAgent[] = [
  {
    id: "AGT-DEMO-01",
    name: "Rohan Deshmukh (Demo Advisor)",
    role: "Senior Property Consultant",
    assignedLocations: ["Gachibowli", "Kokapet"],
    shift: "Mon–Sat, 9:30 AM – 6:30 PM",
  },
  {
    id: "AGT-DEMO-02",
    name: "Ananya Reddy (Demo Advisor)",
    role: "Residential Portfolio Advisor",
    assignedLocations: ["Kondapur", "Miyapur"],
    shift: "Tue–Sun, 10:00 AM – 7:00 PM",
  },
  {
    id: "AGT-DEMO-03",
    name: "Vikram Nair (Demo Advisor)",
    role: "Villas & West Corridor Specialist",
    assignedLocations: ["Tellapur", "Kokapet"],
    shift: "Mon–Sat, 10:00 AM – 7:00 PM",
  },
  {
    id: "AGT-DEMO-04",
    name: "Meera Kulkarni (Demo Advisor)",
    role: "Commercial & Cross-Zone Advisor",
    assignedLocations: ["Other", "Gachibowli", "Kondapur"],
    shift: "Mon–Sat, 9:30 AM – 6:00 PM",
  },
];
