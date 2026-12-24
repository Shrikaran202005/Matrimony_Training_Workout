import { Request, Response } from "express";
import { DriverService } from "../services/driver.service";


export class DriverController {
  static async getAll(req: Request, res: Response) {
    try {
      const data = await DriverService.getAll(req.query);
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  }


  static async getById(req: Request, res: Response) {
    try {
      const data = await DriverService.getById(Number(req.params.id));
      res.json(data);
    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  }


  static async create(req: Request, res: Response) {
    try {
      const id = await DriverService.create(req.body);
      console.log(req.body)
      res.status(201).json({ message: "Driver created", id });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  }


  static async update(req: Request, res: Response) {
    try {
      await DriverService.update(Number(req.params.id), req.body);
      res.json({ message: "Driver updated" });
    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  }


  static async delete(req: Request, res: Response) {
    try {
      await DriverService.delete(Number(req.params.id));
      res.json({ message: "Driver deleted" });
    } catch (err: any) {
      res.status(404).json({ message: err.message });
    }
  }
}


