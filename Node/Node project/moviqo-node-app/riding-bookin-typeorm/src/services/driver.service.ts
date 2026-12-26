import { AppDataSource } from "../config/datasource";


import { Driver } from "../entities/Driver";


export class DriverService {
  private static repository = AppDataSource.getRepository(Driver);


  static async createDriver(driverData: Partial<Driver>) {
    const driver = this.repository.create(driverData);


    return await this.repository.save(driver);
  }


  static async getAllDrivers() {
    return await this.repository.find();
  }
  static async getDriverById(id: number) {
    return await this.repository.findOne({
      where: {
        driverId: id,
      },
    });
  }
  static async updateDriver(id: number, driverData: Partial<Driver>) {
    const driver = await this.repository.findOne({
      where: {
        driverId: id,
      },
    });


    if (!driver) {
      throw new Error("Driver not found");
    }


    Object.assign(driver, driverData);//object.assign(target,source)


    return await this.repository.save(driver);
  }
  static async deleteDriver(id: number) {
    return await this.repository.delete(id);
  }
}
