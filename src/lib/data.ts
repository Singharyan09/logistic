import type { IconName } from "@/components/Icon";

export type FleetCategory = "trucks" | "cold" | "vans";

export type Vehicle = {
  name: string;
  cat: FleetCategory;
  icon: IconName;
  image: string;
  from: string;
  to: string;
  desc: string;
  specs: string[];
};

export const FLEET: Vehicle[] = [
  { name: "Crane Truck", cat: "trucks", icon: "crane", image: "/images/fleet-crane.webp", from: "#13305a", to: "#3a6db0",
    desc: "Integrated hydraulic crane for heavy lifts, site deliveries and machinery placement.",
    specs: ["Up to 8t lift", "Heavy duty", "Site ready"] },
  { name: "Tautliner", cat: "trucks", icon: "truck", image: "/images/fleet-tautliner.webp", from: "#0b1f3a", to: "#2b5c9a",
    desc: "Curtain-sided trailers for fast side loading of palletised freight.",
    specs: ["6–22 pallets", "Tailgate option", "Side load"] },
  { name: "Prime Mover", cat: "trucks", icon: "truck", image: "/images/fleet-prime-mover.webp", from: "#1a2a44", to: "#4a6a95",
    desc: "Long-haul interstate power for semi-trailers, B-doubles and container moves.",
    specs: ["Interstate", "B-double rated", "GPS tracked"] },
  { name: "Refrigerated Truck", cat: "cold", icon: "snow", image: "/images/fleet-reefer-truck.webp", from: "#0d3b5c", to: "#1f86b8",
    desc: "Temperature-controlled freight from chilled to frozen with live monitoring.",
    specs: ["-25°C to +25°C", "6–14 pallets", "Temp logging"] },
  { name: "Flatbed", cat: "trucks", icon: "trailer", image: "/images/fleet-flatbed.webp", from: "#2a2f3a", to: "#5a6476",
    desc: "Open deck for steel, timber, building materials and oversized loads.",
    specs: ["6–14 pallets", "Oversize OK", "Crane access"] },
  { name: "Pantech", cat: "trucks", icon: "box", image: "/images/fleet-pantech.webp", from: "#13305a", to: "#5b7fb0",
    desc: "Fully enclosed rigid body protecting goods from weather and theft.",
    specs: ["6–14 pallets", "Fully enclosed", "Tailgate"] },
  { name: "Dry Van", cat: "vans", icon: "van", image: "/images/fleet-dry-van.webp", from: "#3b3f4a", to: "#727b8c",
    desc: "Nimble, lockable van for metro parcels, small consignments and same-day runs.",
    specs: ["1 tonne", "Lockable", "Same day"] },
  { name: "Refrigerated Van", cat: "cold", icon: "snow", image: "/images/fleet-reefer-van.webp", from: "#0f4c5c", to: "#2aa5b8",
    desc: "Compact cold-chain van for pharma, florists and food last-mile delivery.",
    specs: ["2 tonne", "Cold chain", "Metro"] },
];

export const FLEET_FILTERS: { value: FleetCategory | "all"; label: string }[] = [
  { value: "all", label: "All vehicles" },
  { value: "trucks", label: "Trucks" },
  { value: "cold", label: "Refrigerated" },
  { value: "vans", label: "Vans" },
];

export const STORAGE: { name: string; icon: IconName; desc: string }[] = [
  { name: "Vehicle Storage", icon: "car", desc: "Secure, covered bays for cars, utes and fleet vehicles with 24/7 CCTV." },
  { name: "Trailer Storage", icon: "trailer", desc: "Park trailers and containers between runs in our gated yards." },
  { name: "Overnight Storage", icon: "moon", desc: "Safe overnight holding for loaded trucks and freight in transit." },
  { name: "Temporary Holding", icon: "clock", desc: "Cross-dock and hold freight during interstate transfers." },
  { name: "Short-Term Storage", icon: "box", desc: "Flexible week-to-week pallet storage without lock-in contracts." },
  { name: "Furniture Storage", icon: "sofa", desc: "Clean, dry, pest-controlled space for furniture and household goods." },
  { name: "Warehouse Storage", icon: "warehouse", desc: "Long-term racked warehousing with inventory management and pick & pack." },
  { name: "Open Yard Storage", icon: "yard", desc: "Large hardstand for caravans, boats, machinery and bulky equipment." },
];

export const INDUSTRIES: { name: string; icon: IconName; image: string; from: string; to: string; desc: string }[] = [
  { name: "Construction", icon: "hardhat", image: "/images/ind-construction.webp", from: "#5a3a12", to: "#b06a1f", desc: "Site deliveries, crane lifts and building materials on schedule." },
  { name: "Manufacturing", icon: "gear", image: "/images/ind-manufacturing.webp", from: "#1b2f4d", to: "#3e6493", desc: "Inbound raw materials and outbound finished goods, just in time." },
  { name: "Healthcare & Pharma", icon: "pulse", image: "/images/ind-healthcare.webp", from: "#0f4c5c", to: "#2a95a8", desc: "Temperature-controlled, compliant handling of medical supplies." },
  { name: "Retail & E-commerce", icon: "cart", image: "/images/ind-retail.webp", from: "#3a1f55", to: "#7b4db0", desc: "Store replenishment, returns and fast last-mile delivery." },
  { name: "Food & Beverage", icon: "food", image: "/images/ind-food.webp", from: "#1f4d2a", to: "#3e9356", desc: "Cold-chain logistics keeping produce fresh from farm to shelf." },
  { name: "Automotive & Parts", icon: "wrench", image: "/images/ind-automotive.webp", from: "#2b2f38", to: "#636b7c", desc: "Spare parts, machinery and vehicle transport across the country." },
];

export type Location = { city: string; x: number; y: number; hq?: boolean; depots: string[] };

export const LOCATIONS: Location[] = [
  { city: "Adelaide", x: 319, y: 292, hq: true, depots: ["Head office & main depot — Wingfield", "12,000 m² warehouse", "Metro & regional SA runs"] },
  { city: "Melbourne", x: 370, y: 322, depots: ["Cross-dock — Laverton North", "Daily Adelaide–Melbourne linehaul", "Cold storage on site"] },
  { city: "Sydney", x: 429, y: 281, depots: ["Depot — Wetherill Park", "Metro taxi trucks & vans", "Overnight interstate"] },
  { city: "Canberra", x: 408, y: 296, depots: ["Partner depot — Fyshwick", "Government & retail freight", "Twice-weekly Sydney link"] },
  { city: "Brisbane", x: 456, y: 215, depots: ["Depot — Eagle Farm", "Port & airport freight", "QLD regional connections"] },
  { city: "Perth", x: 120, y: 261, depots: ["Partner depot — Kewdale", "Weekly Adelaide–Perth linehaul", "Mining & resources freight"] },
];

export const PARTNERS = ["Northwind", "Bluegum Foods", "Coastline Retail", "Ironbark Build", "Southern Cross Pharma", "Kestrel Parts", "Mallee Mills", "Harbour Freight Co."];

export const TESTIMONIALS = [
  { name: "Sarah Mitchell", role: "Ops Manager, Bluegum Foods", text: "Their refrigerated fleet has been flawless. Every pallet arrives at temperature and the live tracking means our customers are never left guessing." },
  { name: "James O'Connor", role: "Site Lead, Ironbark Build", text: "The crane truck crew placed our steel exactly where we needed it, on time, first go. They're now our default for every site delivery." },
  { name: "Priya Nair", role: "Founder, Coastline Retail", text: "We scaled from 50 to 800 orders a week and Haulix scaled with us. Warehousing plus last-mile in one place saves us hours every week." },
  { name: "Tom Fletcher", role: "Procurement, Kestrel Parts", text: "Clear quotes, no hidden fees and a real person answers the phone. Rare in this industry." },
  { name: "Mei Chen", role: "Logistics Coordinator, Southern Cross Pharma", text: "Compliance documentation is always ready before we ask. Their cold-chain process gives us total confidence." },
];

export const FAQS = [
  { q: "Which areas do you service?", a: "We run daily metro services in Adelaide, Melbourne, Sydney and Brisbane, plus scheduled linehaul to Canberra and Perth. Regional deliveries are available on request." },
  { q: "How do I get a quote?", a: "Fill in the quote form with your pickup, delivery and load details. We reply within 24 hours on business days, and usually much sooner." },
  { q: "What vehicle types do you have?", a: "Crane trucks, tautliners, prime movers, refrigerated trucks, flatbeds, pantechs, plus 1 t dry vans and 2 t refrigerated vans." },
  { q: "Do you offer short- and long-term storage?", a: "Yes. From a single overnight pallet to long-term racked warehousing, with no lock-in contracts on short-term storage." },
  { q: "How do you keep my goods safe?", a: "All freight is insured in transit, our yards are gated with 24/7 CCTV, and every vehicle is GPS tracked with proof of delivery photos." },
  { q: "Can you move oversized loads?", a: "Yes. Our flatbeds and crane trucks handle oversize freight, and we arrange permits and pilot vehicles where required." },
  { q: "Do you work with subcontractors?", a: "We're always keen to hear from reliable owner-drivers. Contact us with your vehicle details." },
];

export const STATS = {
  home: [
    { value: 12500, label: "Deliveries completed" },
    { value: 45, label: "Vehicles in fleet" },
    { value: 15, label: "Years experience" },
    { value: 6, label: "Cities served" },
  ],
  about: [
    { value: 12500, label: "Deliveries completed" },
    { value: 45, label: "Vehicles in fleet" },
    { value: 15, label: "Years experience" },
    { value: 120, label: "Team members" },
  ],
};
