import { Router } from "express";


import {
  getDrivers,
  getDriver,
  createDriver,
  updateDriver,
  deleteDriver,
} from "../controllers/driver.controller"


const router = Router();
//http://localhost:3000/api/drivers
router.get("/", getDrivers);//http://localhost:portno/api/drivers


router.get("/querybyID", getDriver);


router.post("/", createDriver);


router.put("/:driverid", updateDriver);


router.delete("/:driverid", deleteDriver);


export default router;


