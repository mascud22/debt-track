import express from 'express';
const router = express.Router();
import { getDebts, createDebt,deleteDebt,updateDebt,editDebts,addDebt,clearDebt } from '../routesControllers/controllers.js';

router.get("/", getDebts);
router.post("/", createDebt);
router.delete("/:id", deleteDebt);
router.put("/:id", updateDebt);
router.put("/:id/add-payment", editDebts);
router.put("/:id/add-history", addDebt);
router.delete("/", clearDebt);
// router.get("/payments", paymentHappen);

export default router;
