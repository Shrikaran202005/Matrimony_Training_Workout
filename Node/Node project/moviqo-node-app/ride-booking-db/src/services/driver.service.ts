import { DriverRepository } from "../repository/driver.repository";
import { Driver } from "../models/driver.model";


export class DriverService {
  static async getAll(filters: any) {
    return DriverRepository.getAll(filters);
  }


  static async getById(id: number) {
    const driver = await DriverRepository.getById(id);
    if (!driver) throw new Error("Driver not found");
    return driver;
  }


  static async create(driver: Driver) {
    return DriverRepository.create(driver);
  }


  // static async update(id: number, driver: Driver) {
  //   const existing = await DriverRepository.getById(id);
  //   if (!existing) throw new Error("Driver not found");


  //   return DriverRepository.update(id, driver);
  // }
  static async update(id: number, driver: Driver) {
    const existing = await DriverRepository.getById(id);


    if (!existing) {
      throw new Error("Driver not found");
    }


    const updatedDriver = {
      ...existing,
      ...driver,
    };


    return DriverRepository.update(id, updatedDriver);
  }
  static async delete(id: number) {
    const existing = await DriverRepository.getById(id);
    if (!existing) throw new Error("Driver not found");


    return DriverRepository.delete(id);
  }
}
