import express from "express";


import { AppDataSource } from "./config/datasource";
import router from "./routes/driver.routes";


const app = express();


app.use(express.json());
// Register Routes
app.use("/api", router);




AppDataSource.initialize()
  .then(() => {
    console.log("Database Connected Successfully");


    app.listen(3000, () => {
      console.log("Server Running on Port 3000");
    });
  })
  .catch((error) => {
    console.log(error);
  });
