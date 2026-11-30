import { LostItem, ItemCategory } from "./types";

export const ITEMS_PER_PAGE = 15;
export const CLAIMS_PER_PAGE = 10;

export const categories: { label: string; value: ItemCategory }[] = [
  { label: "All Items", value: "ALL" },
  { label: "Accessories", value: "ACCESSORY" },
  { label: "Bags", value: "BAG" },
  { label: "Wallets", value: "WALLET" },
  { label: "Gadgets", value: "GADGET" },
  { label: "Clothing", value: "CLOTHING" },
  { label: "Documents", value: "DOCUMENT" },
  { label: "Other", value: "OTHER" },
];

export const mockDatabase: LostItem[] = [
  { id: "lf_001", itemName: "Black Leather Wallet", description: "Found under the seat near the back door.", plateNumber: "ABC 1234", driverName: "Juan Dela Cruz", conductorName: "Pedro Penduko", category: "WALLET", datePosted: "2026-04-06T10:00:00Z" },
  { id: "lf_002", itemName: "Red Jansport Backpack", description: "Left on the luggage rack.", plateNumber: "XYZ 5678", driverName: "Mario Speedwagon", conductorName: "Luigi Mansion", category: "BAG", datePosted: "2026-04-06T08:00:00Z" },
  { id: "lf_003", itemName: "iPhone 15 Pro Max", description: "Found on the floor near the entrance.", plateNumber: "DEF 9012", driverName: "Crisostomo Ibarra", conductorName: "Sisa Doe", category: "GADGET", datePosted: "2026-04-06T09:00:00Z" },
  { id: "lf_004", itemName: "Blue Umbrella", description: "Generic blue folding umbrella left on the seat.", plateNumber: "ABC 1234", driverName: "Juan Dela Cruz", conductorName: "Pedro Penduko", category: "ACCESSORY", datePosted: "2026-04-05T14:00:00Z" },
  { id: "lf_005", itemName: "Official TOR", description: "Sealed envelope from PUP.", plateNumber: "GHI 3456", driverName: "Jose Rizal", conductorName: "Andres Bonifacio", category: "DOCUMENT", datePosted: "2026-04-05T10:00:00Z" },
  { id: "lf_006", itemName: "Samsung Galaxy Buds", description: "White case, found under passenger seat.", plateNumber: "JKL 7890", driverName: "Apolinario Mabini", conductorName: "Antonio Luna", category: "GADGET", datePosted: "2026-04-05T08:00:00Z" },
  { id: "lf_007", itemName: "Gray Hoodie", description: "Left on the handrail near the door.", plateNumber: "MNO 1122", driverName: "Emilio Aguinaldo", conductorName: "Manuel Quezon", category: "CLOTHING", datePosted: "2026-04-04T18:00:00Z" },
  { id: "lf_008", itemName: "Laptop Charger", description: "Lenovo charger found near the driver area.", plateNumber: "PQR 3344", driverName: "Juan Dela Cruz", conductorName: "Pedro Penduko", category: "ACCESSORY", datePosted: "2026-04-04T15:00:00Z" },
  { id: "lf_009", itemName: "Prescription Glasses", description: "Black frame, found on the floor.", plateNumber: "STU 5566", driverName: "Mario Speedwagon", conductorName: "Luigi Mansion", category: "ACCESSORY", datePosted: "2026-04-04T09:00:00Z" },
  { id: "lf_010", itemName: "ADT I.D.", description: "Unidentified ID found inside the jeep.", plateNumber: "VWX 7788", driverName: "Crisostomo Ibarra", conductorName: "Sisa Doe", category: "DOCUMENT", datePosted: "2026-04-03T11:00:00Z" },
  { id: "lf_011", itemName: "Reusable Water Bottle", description: "Steel bottle with stickers.", plateNumber: "YZA 9900", driverName: "Jose Rizal", conductorName: "Andres Bonifacio", category: "OTHER", datePosted: "2026-04-03T14:00:00Z" },
  { id: "lf_012", itemName: "Canvas Tote Bag", description: "White tote bag with minimal dirt.", plateNumber: "BCD 1122", driverName: "Apolinario Mabini", conductorName: "Antonio Luna", category: "BAG", datePosted: "2026-04-03T17:00:00Z" },
  { id: "lf_013", itemName: "Power Bank", description: "Black 10,000 mAh power bank.", plateNumber: "EFG 3344", driverName: "Emilio Aguinaldo", conductorName: "Manuel Quezon", category: "GADGET", datePosted: "2026-04-02T08:00:00Z" },
  { id: "lf_014", itemName: "Neck Pillow", description: "Gray memory foam neck pillow.", plateNumber: "HIJ 5566", driverName: "Juan Dela Cruz", conductorName: "Pedro Penduko", category: "OTHER", datePosted: "2026-04-02T16:00:00Z" },
  { id: "lf_015", itemName: "Brown Purse", description: "Small leather purse with coin compartment.", plateNumber: "KLM 7788", driverName: "Mario Speedwagon", conductorName: "Luigi Mansion", category: "WALLET", datePosted: "2026-04-02T13:00:00Z" },
  { id: "lf_016", itemName: "Smart Watch", description: "Found near the entrance, screen locked.", plateNumber: "NOP 9900", driverName: "Crisostomo Ibarra", conductorName: "Sisa Doe", category: "GADGET", datePosted: "2026-04-01T12:00:00Z" },
  { id: "lf_017", itemName: "Ball Cap", description: "Black cap with no logo.", plateNumber: "QRS 1122", driverName: "Jose Rizal", conductorName: "Andres Bonifacio", category: "CLOTHING", datePosted: "2026-04-01T09:00:00Z" },
  { id: "lf_018", itemName: "Kids Lunchbox", description: "Blue lunchbox with superhero print.", plateNumber: "TUV 3344", driverName: "Apolinario Mabini", conductorName: "Antonio Luna", category: "OTHER", datePosted: "2026-03-31T11:00:00Z" },
  { id: "lf_019", itemName: "Textbook", description: "Engineering textbook, no name written.", plateNumber: "WXY 5566", driverName: "Emilio Aguinaldo", conductorName: "Manuel Quezon", category: "DOCUMENT", datePosted: "2026-03-31T15:00:00Z" },
  { id: "lf_020", itemName: "Yellow Sling Bag", description: "Small yellow bag left on the floor.", plateNumber: "ZAB 7788", driverName: "Juan Dela Cruz", conductorName: "Pedro Penduko", category: "BAG", datePosted: "2026-03-30T18:00:00Z" },
];
