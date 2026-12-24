import { Router } from "express";
import {
  createMedicine,
  deleteMedicine,
  getMedicine,
  getMedicines,
  markMedicineTaken,
  updateMedicine
} from "../controllers/medicineController.js";
import { authenticateToken } from "../middleware/authenticateToken.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(authenticateToken);
router.route("/").get(asyncHandler(getMedicines)).post(asyncHandler(createMedicine));
router
  .route("/:id")
  .get(asyncHandler(getMedicine))
  .put(asyncHandler(updateMedicine))
  .delete(asyncHandler(deleteMedicine));
router.patch("/:id/taken", asyncHandler(markMedicineTaken));

export default router;
