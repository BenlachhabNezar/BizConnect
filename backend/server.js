import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import opportunityRoutes from "./routes/opportunityRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import partnershipRoutes from "./routes/partnershipRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import negotiationRoutes from "./routes/negotiationRoutes.js";
import verificationRoutes from "./routes/verificationRoutes.js";
import matchingRoutes from "./routes/matchingRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
//route 
app.use("/api/auth", authRoutes);
//company route
app.use("/api/companies", companyRoutes);
//oportunity 
app.use("/api/opportunities", opportunityRoutes);
//product
app.use("/api/products", productRoutes);
//partnership
app.use("/api/partnerships", partnershipRoutes);
//msg
app.use("/api/messages", messageRoutes);
//notif
app.use("/api/notifications", notificationRoutes);
//nego
app.use("/api/negotiations", negotiationRoutes);

app.use("/api/verifications", verificationRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to BizConnect API!");
});

app.use("/api/matching", matchingRoutes);

app.use("/api/dashboard", dashboardRoutes);

const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`BizConnect server running on port ${PORT}`);
  });
};

startServer();