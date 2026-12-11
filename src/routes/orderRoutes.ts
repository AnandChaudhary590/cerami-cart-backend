import { Router } from "express";
import { requireRole } from "../middleware/authMiddleware";
import { createOrder,
         getMyOrders,
         getOrderById,
         cancelOrder,
         getAllOrders,
         updateOrderStatus,
 } from "../controllers/orderController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/", authMiddleware, createOrder);
router.get("/", authMiddleware, getMyOrders);
router.get("/:id", authMiddleware, getOrderById);
 router.put("/:id/cancel", authMiddleware, cancelOrder); 

 router.get(
  "/admin/all",
  authMiddleware,
  requireRole("ADMIN"),
  getAllOrders
);

router.patch(
  "/admin/:id/status",
  authMiddleware,
  requireRole("ADMIN"),
  updateOrderStatus
);

export default router;