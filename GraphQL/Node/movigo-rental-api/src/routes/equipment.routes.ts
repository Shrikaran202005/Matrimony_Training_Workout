import { Router } from "express";
import { EquipmentController } from "../controllers/equipment.controller";


const router = Router();
console.log("in routes")
router.get("/equipment", EquipmentController.getAllEquipment);


router.get("/equipment/:id", EquipmentController.getEquipmentById);


router.post("/equipment", EquipmentController.addEquipment);


router.put("/equipment/:id", EquipmentController.updateEquipment);


router.delete("/equipment/:id", EquipmentController.deleteEquipment);


export default router;
