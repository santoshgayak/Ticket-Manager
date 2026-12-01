import { Router } from "express";
import {
  deleteTicket,
  getOneTicket,
  getTicket,
  postTicket,
  updateTicket,
  getAllTickets,
} from "../controllers/ticket.controller";
const router = Router();
router.post("/", postTicket);
router.get("/", getTicket);
router.get("/", getAllTickets);

router.get("/:id", getOneTicket);
router.put("/:id", updateTicket);
router.delete("/:id", deleteTicket);
export default router;
