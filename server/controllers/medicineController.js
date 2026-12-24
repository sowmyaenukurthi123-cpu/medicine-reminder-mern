import Medicine from "../models/Medicine.js";
import HttpError from "../utils/HttpError.js";
import { validateMedicineInput } from "../utils/validateMedicine.js";

function validatedInput(body, options) {
  const { errors, value } = validateMedicineInput(body, options);
  if (errors.length) {
    throw new HttpError(400, errors.join(" "));
  }
  return value;
}

export async function createMedicine(request, response) {
  const medicine = await Medicine.create({
    ...validatedInput(request.body),
    user: request.userId
  });
  return response.status(201).json({ medicine });
}

export async function getMedicines(request, response) {
  const medicines = await Medicine.find({ user: request.userId }).sort({
    date: 1,
    time: 1,
    createdAt: -1
  });
  return response.json({ medicines });
}

export async function getMedicine(request, response) {
  const medicine = await Medicine.findOne({
    _id: request.params.id,
    user: request.userId
  });
  if (!medicine) {
    throw new HttpError(404, "Medicine not found.");
  }
  return response.json({ medicine });
}

export async function updateMedicine(request, response) {
  const updates = validatedInput(request.body, { partial: true });
  if (!Object.keys(updates).length) {
    throw new HttpError(400, "Provide at least one medicine field to update.");
  }

  const medicine = await Medicine.findOneAndUpdate(
    { _id: request.params.id, user: request.userId },
    { $set: updates },
    { new: true, runValidators: true }
  );
  if (!medicine) {
    throw new HttpError(404, "Medicine not found.");
  }
  return response.json({ medicine });
}

export async function deleteMedicine(request, response) {
  const medicine = await Medicine.findOneAndDelete({
    _id: request.params.id,
    user: request.userId
  });
  if (!medicine) {
    throw new HttpError(404, "Medicine not found.");
  }
  return response.json({ message: "Medicine deleted." });
}

export async function markMedicineTaken(request, response) {
  const medicine = await Medicine.findOneAndUpdate(
    { _id: request.params.id, user: request.userId },
    { $set: { status: "taken" } },
    { new: true, runValidators: true }
  );
  if (!medicine) {
    throw new HttpError(404, "Medicine not found.");
  }
  return response.json({ medicine });
}
