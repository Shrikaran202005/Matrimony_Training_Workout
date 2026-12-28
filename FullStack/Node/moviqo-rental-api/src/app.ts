import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import equipmentRoutes from "./routes/equipment.routes";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());


app.use("/api", equipmentRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
