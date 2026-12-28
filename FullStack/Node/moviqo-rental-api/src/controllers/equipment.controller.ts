import { Request, Response } from "express";
import { EquipmentService } from "../services/equipment.service";

export class EquipmentController {
  static async getAllEquipment(req: Request, res: Response) {
    try {
      const equipment = await EquipmentService.getAllEquipment();

      res.status(200).json(equipment);
    } catch (error) {
      res.status(500).json({
        message: "Unable to fetch equipment",
      });
    }
  }

  static async getEquipmentById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const equipment = await EquipmentService.getEquipmentById(id);

      res.status(200).json(equipment);
    } catch (error) {
      res.status(500).json({
        message: "Unable to fetch equipment",
      });
    }
  }

  static async addEquipment(req: Request, res: Response) {
    try {
      const result = await EquipmentService.addEquipment(req.body);

      res.status(201).json({
        message: "Equipment Added Successfully",
        result,
      });
    } catch (error) {
      console.log(error)
      res.status(500).json({
        message: "Unable to add equipment",
      });
    }
  }

  static async updateEquipment(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const result = await EquipmentService.updateEquipment(id, req.body);

      res.status(200).json({
        message: "Equipment Updated Successfully",
        result,
      });
    } catch (error) {
      res.status(500).json({
        message: "Unable to update equipment",
      });
    }
  }

  static async deleteEquipment(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const result = await EquipmentService.deleteEquipment(id);

      res.status(200).json({
        message: "Equipment Deleted Successfully",
        result,
      });
    } catch (error) {
      res.status(500).json({
        message: "Unable to delete equipment",
      });
    }
  }
}
