import express from "express";
import dotenv from "dotenv";
import driverRoutes from "./routes/driver.routes";


dotenv.config();


const app = express();


app.use(express.json());
console.log("before routes")
app.use("/api", driverRoutes);
console.log("app.listen is going to be executed")
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
