import { test } from "node:test";
import assert from "node:assert/strict";
import { computeRoi, ROI_EXAMPLE } from "../../src/lib/roi.ts";

const close = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

test("example inputs produce the documented results", () => {
  const r = computeRoi(ROI_EXAMPLE);
  close(r.grossBenefit, 104000);      // 0.8 × (90k + 40k)
  close(r.annualNet, 84000);          // 104k − 12k − 8k
  close(r.paybackYears!, 250000 / 84000);
  close(r.annualRoi!, 84000 / 250000);
  close(r.fiveYearNet, 5 * 84000 - 250000);
  assert.deepEqual(r.cumulative.map(Math.round), [-250000, -166000, -82000, 2000, 86000, 170000]);
  assert.deepEqual(r.errors, {});
});

test("utilization is applied once to the combined benefit, not to costs", () => {
  const r = computeRoi({ ...ROI_EXAMPLE, utilization: 50 });
  close(r.annualNet, 0.5 * 130000 - 20000);
});

test("no payback when net benefit is zero or negative", () => {
  const r = computeRoi({ ...ROI_EXAMPLE, laborSavings: 0, contribution: 0 });
  assert.equal(r.paybackYears, null);
  close(r.annualNet, -20000);
  close(r.annualRoi!, -20000 / 250000);
  close(r.fiveYearNet, -100000 - 250000);
});

test("zero installed cost is flagged and yields no ROI", () => {
  const r = computeRoi({ ...ROI_EXAMPLE, installedCost: 0 });
  assert.equal(r.annualRoi, null);
  assert.equal(r.paybackYears, null);
  assert.ok(r.errors.installedCost);
});

test("negative, non-numeric and out-of-range inputs are flagged", () => {
  const r = computeRoi({ ...ROI_EXAMPLE, maintenance: -1, operating: Number.NaN, utilization: 120 });
  assert.ok(r.errors.maintenance);
  assert.ok(r.errors.operating);
  assert.ok(r.errors.utilization);
});
