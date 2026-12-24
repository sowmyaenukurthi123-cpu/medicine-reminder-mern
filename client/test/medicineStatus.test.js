import assert from "node:assert/strict";
import test from "node:test";
import { getMedicineStatus } from "../src/utils/medicineStatus.js";

const now = new Date(2026, 11, 23, 12, 0, 30);

function medicine(time, status = "pending") {
  return { date: "2026-12-23", time, status };
}

test("classifies upcoming, due, and missed medicines by local schedule time", () => {
  assert.equal(getMedicineStatus(medicine("12:01"), now), "upcoming");
  assert.equal(getMedicineStatus(medicine("12:00"), now), "due");
  assert.equal(getMedicineStatus(medicine("11:59"), now), "missed");
});

test("keeps a medicine due for its scheduled minute and marks the following minute missed", () => {
  assert.equal(
    getMedicineStatus(medicine("12:00"), new Date(2026, 11, 23, 12, 0, 59)),
    "due"
  );
  assert.equal(
    getMedicineStatus(medicine("12:00"), new Date(2026, 11, 23, 12, 1, 0)),
    "missed"
  );
});

test("preserves the user's taken status regardless of schedule time", () => {
  assert.equal(getMedicineStatus(medicine("11:00", "taken"), now), "taken");
});
