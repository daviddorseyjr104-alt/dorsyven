/**
 * Automation ROI — illustrative simple-payback model.
 *
 *   gross benefit  = U × (L + P)         U = utilization (0–1)
 *   annual net     = gross − M − O
 *   payback (yrs)  = C ÷ net             (only when net > 0)
 *   annual ROI     = net ÷ C
 *   5-yr cumulative= 5 × net − C
 *
 * L (labor savings) and P (additional contribution profit) are both estimated
 * at full planned operation, so utilization is applied once to their sum.
 * P must be contribution margin of *additional sellable* output, excluding any
 * labor already counted in L — this is what prevents double counting.
 * No discounting, tax, depreciation, financing, ramp up or residual value.
 */
export type RoiInputs = {
  installedCost: number;     // C
  laborSavings: number;      // L, per year
  contribution: number;      // P, per year
  maintenance: number;       // M, per year
  operating: number;         // O, per year
  utilization: number;       // percent 0–100
};

export type RoiResult = {
  grossBenefit: number;
  annualNet: number;
  paybackYears: number | null;
  annualRoi: number | null;
  fiveYearNet: number;
  cumulative: number[]; // index = year 0..5
  errors: Partial<Record<keyof RoiInputs, string>>;
};

export const ROI_YEARS = 5;

export function validateRoi(i: RoiInputs) {
  const errors: RoiResult["errors"] = {};
  (Object.keys(i) as (keyof RoiInputs)[]).forEach((k) => {
    const v = i[k];
    if (!Number.isFinite(v)) errors[k] = "Enter a number.";
    else if (v < 0) errors[k] = "Must be zero or more.";
  });
  if (!errors.utilization && i.utilization > 100) errors.utilization = "Must be between 0 and 100%.";
  if (!errors.installedCost && i.installedCost === 0) errors.installedCost = "Enter the installed cost.";
  return errors;
}

export function computeRoi(i: RoiInputs): RoiResult {
  const errors = validateRoi(i);
  const u = Math.min(1, Math.max(0, (i.utilization || 0) / 100));
  const grossBenefit = u * ((i.laborSavings || 0) + (i.contribution || 0));
  const annualNet = grossBenefit - (i.maintenance || 0) - (i.operating || 0);
  const C = i.installedCost || 0;
  const paybackYears = annualNet > 0 && C > 0 ? C / annualNet : null;
  const annualRoi = C > 0 ? annualNet / C : null;
  const cumulative = Array.from({ length: ROI_YEARS + 1 }, (_, y) => y * annualNet - C);
  return { grossBenefit, annualNet, paybackYears, annualRoi, fiveYearNet: ROI_YEARS * annualNet - C, cumulative, errors };
}

export const ROI_EXAMPLE: RoiInputs = {
  installedCost: 250000,
  laborSavings: 90000,
  contribution: 40000,
  maintenance: 12000,
  operating: 8000,
  utilization: 80,
};
