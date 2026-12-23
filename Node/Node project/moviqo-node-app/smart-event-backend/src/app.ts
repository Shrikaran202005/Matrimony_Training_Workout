import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event.routes";
import driverRoutes from "./routes/driver.routes"; //for http methods
//for static files


import path from "node:path";


const app = express();
const PORT = 3000;


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/events", eventRoutes);
app.use("/api/drivers", driverRoutes);//for http methods




//for static files - routes


// app.use("/api/banner", bannerRoutes);
app.use(
  "/api/banner",
  express.static(path.join(__dirname, "../public/banners")),
);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


