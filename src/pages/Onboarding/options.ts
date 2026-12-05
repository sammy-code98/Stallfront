const toOptions = (labels: readonly string[]) =>
  labels.map((label) => ({ key: label, label }));

export const STATES = toOptions([
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT (Abuja)",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
]);

export const BANKS = toOptions([
  "Access Bank",
  "Citibank Nigeria",
  "Ecobank Nigeria",
  "Fidelity Bank",
  "First Bank of Nigeria",
  "FCMB",
  "Globus Bank",
  "GTBank",
  "Keystone Bank",
  "Kuda",
  "Moniepoint",
  "OPay",
  "PalmPay",
  "Polaris Bank",
  "Providus Bank",
  "Stanbic IBTC Bank",
  "Standard Chartered",
  "Sterling Bank",
  "Titan Trust Bank",
  "UBA",
  "Union Bank",
  "Unity Bank",
  "Wema Bank",
  "Zenith Bank",
]);

/** Matches the catalogue categories in the demo store. */
export const CATEGORIES = toOptions([
  "Fashion",
  "Accessories",
  "Footwear",
  "Beauty",
  "Home",
  "Food & Drink",
  "Arts & Crafts",
  "Electronics",
  "Health & Wellness",
  "Kids & Toys",
  "Books & Stationery",
]);

export const BUSINESS_TYPES = [
  { key: "business-name", label: "Business name (sole trader or partnership)" },
  { key: "ltd", label: "Private limited company (Ltd)" },
  { key: "plc", label: "Public limited company (PLC)" },
  { key: "trustees", label: "Incorporated trustees (NGO or charity)" },
];

export const ROLES = [
  { key: "owner", label: "Owner or proprietor" },
  { key: "director", label: "Director" },
  { key: "manager", label: "Manager" },
  { key: "staff", label: "Staff member" },
];

export const ID_TYPES = [
  { key: "nin", label: "National ID (NIN slip or card)" },
  { key: "passport", label: "International passport" },
  { key: "drivers-licence", label: "Driver's licence" },
  { key: "voters-card", label: "Voter's card" },
];

export const GENDERS = [
  { key: "female", label: "Female" },
  { key: "male", label: "Male" },
  { key: "unspecified", label: "Prefer not to say" },
];

export const DISPATCH_TIMES = [
  { key: "same-day", label: "Same day" },
  { key: "1-2-days", label: "1 to 2 working days" },
  { key: "3-5-days", label: "3 to 5 working days" },
  { key: "made-to-order", label: "Made to order (up to 2 weeks)" },
];

export const DELIVERY_AREAS = [
  { key: "own-state", label: "My state only" },
  { key: "nationwide", label: "Anywhere in Nigeria" },
];

export const RETURN_POLICIES = [
  { key: "7-day-returns", label: "Returns and exchanges within 7 days" },
  { key: "exchange-only", label: "Exchanges only" },
  { key: "faulty-only", label: "Only faulty or wrong items" },
  { key: "final-sale", label: "No returns (final sale)" },
];

export const labelFor = (
  options: readonly { key: string; label: string }[],
  key: unknown,
) => options.find((o) => o.key === key)?.label ?? String(key ?? "");
