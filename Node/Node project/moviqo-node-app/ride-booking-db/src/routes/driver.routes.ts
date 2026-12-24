import { Router } from "express";
import { DriverController } from "../controllers/driver.controller";


const router = Router();


router.get("/drivers", DriverController.getAll);
router.get("/drivers/:id", DriverController.getById);
router.post("/drivers", DriverController.create);
router.put("/drivers/:id", DriverController.update);
router.delete("/drivers/:id", DriverController.delete);


export default router;
