import { Request, Response } from "express";


import { DriverService } from "../services/driver.service";


export class DriverController {
  static async createDriver(req: Request, res: Response) {
    const driver = await DriverService.createDriver(req.body);


    res.status(201).json(driver);
  }
  static async getAllDrivers(req: Request, res: Response) {
    const drivers = await DriverService.getAllDrivers();


    res.json(drivers);
  }
  static async getDriverById(req: Request, res: Response) {
    const driver = await DriverService.getDriverById(Number(req.params.id));


    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }


    res.json(driver);
  }
  static async updateDriver(req: Request, res: Response) {
    const driver = await DriverService.updateDriver(
      Number(req.params.id),
      req.body,
    );


    res.json(driver);
  }
  static async deleteDriver(req: Request, res: Response) {
    await DriverService.deleteDriver(Number(req.params.id));


    res.json({
      message: "Driver deleted successfully",
    });
  }
}
