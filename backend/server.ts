import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import getTicketRoutes from "./routes/ticket.routes";
import { connectDB } from "./config/db";

dotenv.config();
const app = express();
app.use(express.json());

app.use(cors());
app.use("/api/tickets", getTicketRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Ticket Manager API is running",
  });
});
const PORT = process.env.PORT || 5050;
await connectDB();
app.listen(PORT, () => {
  console.log("server is running at : ", PORT);
});
