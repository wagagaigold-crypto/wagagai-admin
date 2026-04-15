const ManageCertificates = [
  {
    id: 1,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 2,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 3,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "2kg",
    purity: "999.9",
    year: 2020,
    batchNumber: "036521 036",
  },
  {
    id: 4,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 5,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 6,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 7,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 8,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 9,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 10,
    serialNumber: "#10101000000",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1995,
    batchNumber: "036521 036",
  },
  {
    id: 11,
    serialNumber: "#10101000001",
    metalType: "silver",
    weight: "0.5kg",
    purity: "999.5",
    year: 1996,
    batchNumber: "036522 036",
  },
  {
    id: 12,
    serialNumber: "#10101000002",
    metalType: "gold",
    weight: "1.5kg",
    purity: "999.8",
    year: 1997,
    batchNumber: "036523 036",
  },
  {
    id: 13,
    serialNumber: "#10101000003",
    metalType: "copper",
    weight: "2.5kg",
    purity: "999.2",
    year: 1998,
    batchNumber: "036524 036",
  },
  {
    id: 14,
    serialNumber: "#10101000004",
    metalType: "gold",
    weight: "1kg",
    purity: "999.9",
    year: 1999,
    batchNumber: "036525 036",
  },
  {
    id: 15,
    serialNumber: "#10101000005",
    metalType: "silver",
    weight: "0.5kg",
    purity: "999.5",
    year: 2000,
    batchNumber: "036526 036",
  },
  {
    id: 16,
    serialNumber: "#10101000006",
    metalType: "gold",
    weight: "1.5kg",
    purity: "999.8",
    year: 2001,
    batchNumber: "036527 036",
  },
  {
    id: 17,
    serialNumber: "#10101000007",
    metalType: "copper",
    weight: "2.5kg",
    purity: "999.2",
    year: 2002,
    batchNumber: "036527 036",
  },
];

const metalTypeOptions = [
  { value: "gold", label: "Gold" },
  { value: "silver", label: "Silver" },
  { value: "platinum", label: "Platinum" },
];

const weightOptions = [
  { value: "1g", label: "1 Gram" },
  { value: "2g", label: "2 Grams" },
  { value: "2.5g", label: "2.5 Grams" },
  { value: "5g", label: "5 Grams" },
  { value: "10g", label: "10 Grams" },
  { value: "20g", label: "20 Grams" },
  { value: "1oz", label: "1 Ounce" },
  { value: "50g", label: "50 Grams" },
  { value: "100g", label: "100 Grams" },
  { value: "116.64g", label: "116.64 Grams" },
  { value: "500g", label: "500 Grams" },
  { value: "1kg", label: "1 KG" },
];

const brandOptions = [
  { value: "prestige", label: "Prestige" },
  { value: "capgold", label: "Capgold" },
  { value: "mss", label: "MSS" },
];

const getYearOptions = () => {
  const currentYear = new Date().getFullYear();
  const startYear = 1980;
  const yearOptions = [];

  for (let year = startYear; year <= currentYear; year++) {
    yearOptions.push({ value: year.toString(), label: year.toString() });
  }

  return yearOptions;
};

const yearOptions = getYearOptions();

const statusOptions = [
  {value: "active", label: "Active"},
  {value: "inactive", label: "Inactive"}
]

const purityOptions = [
  { value: "999.9", label: "999.9" },
  { value: "995", label: "995" },
  { value: "999", label: "999" },
];

const getPurityOptionHook = (weight: any) => {
  if (
    ["1g", "2g", "2.5g", "5g", "10g", "20g", "1oz", "50g", "100g"].includes(
      weight
    )
  ) {
    return { value: "999.9", label: "999.9" };
  }
  if (weight === "116.64g") {
    return { value: "999", label: "999" };
  }
  if (["500g", "1kg"].includes(weight)) {
    return { value: "999.9", label: "999.9" };
  }
  return [];
};

export {
  ManageCertificates,
  metalTypeOptions,
  weightOptions,
  purityOptions,
  yearOptions,
  statusOptions,
  getPurityOptionHook,
  brandOptions,
};
