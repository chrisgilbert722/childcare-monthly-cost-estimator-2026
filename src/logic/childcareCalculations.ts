export interface ChildcareInput {
  childAge: string;
  careType: string;
  hoursPerWeek: number;
  regionTier: string;
}

export interface ChildcareResult {
  monthlyCostLow: number;
  monthlyCostHigh: number;
  annualCostLow: number;
  annualCostHigh: number;
  costPerHourLow: number;
  costPerHourHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const AGE_MULT: Record<string, [number, number]> = {
  'infant': [1.30, 1.50],
  'toddler': [1.10, 1.25],
  'preschool': [1.0, 1.10],
  'school-age': [0.70, 0.85],
};

const CARE_BASE: Record<string, [number, number]> = {
  'center': [900, 1500],
  'home': [700, 1200],
  'nanny': [2000, 3500],
};

const REGION_MULT: Record<string, [number, number]> = {
  'low-cost': [0.70, 0.80],
  'moderate': [0.90, 1.05],
  'high-cost': [1.10, 1.30],
  'very-high': [1.35, 1.65],
};

export function calculateChildcare(input: ChildcareInput): ChildcareResult {
  const age = AGE_MULT[input.childAge] ?? AGE_MULT['preschool']!;
  const care = CARE_BASE[input.careType] ?? CARE_BASE['center']!;
  const region = REGION_MULT[input.regionTier] ?? REGION_MULT['moderate']!;

  const hoursFactor = input.hoursPerWeek / 40;

  const monthlyCostLow = care[0] * age[0] * region[0] * hoursFactor;
  const monthlyCostHigh = care[1] * age[1] * region[1] * hoursFactor;

  const annualCostLow = monthlyCostLow * 12;
  const annualCostHigh = monthlyCostHigh * 12;

  const monthlyHours = input.hoursPerWeek * 4.33;
  const costPerHourLow = monthlyHours > 0 ? monthlyCostLow / monthlyHours : 0;
  const costPerHourHigh = monthlyHours > 0 ? monthlyCostHigh / monthlyHours : 0;

  const breakdown: ChildcareResult['breakdown'] = [
    { label: 'Care Type Base Rate', valueLow: fmt(care[0]), valueHigh: fmt(care[1]) },
    { label: 'Age Multiplier', valueLow: `${age[0].toFixed(2)}x`, valueHigh: `${age[1].toFixed(2)}x` },
    { label: 'Region Multiplier', valueLow: `${region[0].toFixed(2)}x`, valueHigh: `${region[1].toFixed(2)}x` },
    { label: 'Hours Factor', valueLow: `${hoursFactor.toFixed(2)}x`, valueHigh: `${hoursFactor.toFixed(2)}x` },
    { label: 'Monthly Cost', valueLow: fmt(monthlyCostLow), valueHigh: fmt(monthlyCostHigh) },
    { label: 'Annual Cost', valueLow: fmt(annualCostLow), valueHigh: fmt(annualCostHigh) },
    { label: 'Effective Cost per Hour', valueLow: `$${costPerHourLow.toFixed(2)}`, valueHigh: `$${costPerHourHigh.toFixed(2)}` },
  ];

  return { monthlyCostLow, monthlyCostHigh, annualCostLow, annualCostHigh, costPerHourLow, costPerHourHigh, breakdown };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
