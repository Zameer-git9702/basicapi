import express from 'express'
const router = express.Router();
import {
  getAllCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
} from "../controllers/customerController.js";
router.get("/getCustomers", getAllCustomers);
router.get("/:id", getCustomer);
router.post("/addcustomer", createCustomer);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

export default router;  