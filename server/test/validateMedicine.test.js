import assert from "node:assert/strict";
import test from "node:test";
import { validateMedicineInput } from "../utils/validateMedicine.js";

const validMedicine = {
  medicineName: "Vitamin D",
  dosage: "1 tablet",
  date: "2024-02-29",
  time: "09:30",
  notes: "With breakfast"
};

test("accepts valid medicine details and trims text fields", () => {
  const { errors, value } = validateMedicineInput({
    ...validMedicine,
    medicineName: " Vitamin D "
  });

  assert.deepEqual(errors, []);
  assert.equal(value.medicineName, "Vitamin D");
});

test("rejects invalid calendar dates and out-of-range times", () => {
  const { errors } = validateMedicineInput({
    ...validMedicine,
    date: "2025-02-29",
    time: "25:61"
  });

  assert.ok(errors.some((error) => error.includes("valid medicine date")));
  assert.ok(errors.some((error) => error.includes("valid time")));
});

test("allows a valid partial update but rejects missing required fields on create", () => {
  const partial = validateMedicineInput({ notes: "Updated note" }, { partial: true });
  const incomplete = validateMedicineInput({ notes: "Updated note" });

  assert.deepEqual(partial.errors, []);
  assert.equal(partial.value.notes, "Updated note");
  assert.ok(incomplete.errors.some((error) => error.includes("Medicine name is required")));
});

test("returns a validation error for a missing or non-object body", () => {
  assert.ok(validateMedicineInput(null).errors.length > 0);
  assert.ok(validateMedicineInput(["not", "an", "object"]).errors.length > 0);
});
