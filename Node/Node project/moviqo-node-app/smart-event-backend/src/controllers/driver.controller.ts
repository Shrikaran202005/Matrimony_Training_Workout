import { Request, Response } from "express";
import { DriverService } from "../service/driver.service";


export const getDrivers = async (req: Request, res: Response) => {
  try {
    console.log("getdrivers");
    const drivers = await DriverService.getAllDrivers();


    res.status(200).json(drivers);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch drivers",
    });
  }
};


export const getDriver = async (req: Request, res: Response) => {
  try {
    const id = req.query.driverid as string;
    console.log("get driver based on id invoked");
    if (!id) {
      return res.status(400).json({ message: "Driver ID is required" });
    }


    console.log("Driver ID:", id);


    const driver = await DriverService.getDriverById(String(id));


    return res.status(200).json(driver);
  } catch (error) {
    console.error("getDriver error:", error);
    return res.status(404).json({ message: "Driver not found" });
  }
};


export const createDriver = async (req: Request, res: Response) => {
  try {
    const driver = await DriverService.createDriver(req.body);
    console.log(req.body);
    res.status(201).json(driver);
  } catch {
    res.status(500).json({
      message: "Failed to create driver",
    });
  }
};


export const updateDriver = async (req: Request, res: Response) => {
  try {
    console.log("update driver");
    const id = String(req.params.driverid);
    console.log("inside controller => id = ", id);
    const driver = await DriverService.updateDriver(id, req.body);
    res.status(200).json(driver);
  } catch {
    res.status(500).json({
      message: "Failed to update driver",
    });
  }
};


// export const deleteDriver = async (req: Request, res: Response) => {
//   try {
//     console.log(req.params.driverid)
//    const id = String(req.params.driverid);
// console.log("delete driver id:",id)
//    await DriverService.deleteDriver(id);


//     res.status(200).json({
//       message: "Driver deleted successfully",
//     });
//   } catch {
//     res.status(500).json({
//       message: "Failed to delete driver",
//     });
//   }
// };
export const deleteDriver = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.driverid);


    console.log("delete driver");
    console.log("driver id =", id);


    await DriverService.deleteDriver(id);


    res.status(200).json({
      message: "Driver deleted successfully",
    });
  } catch (error) {
    console.error(error);


    res.status(500).json({
      message: "Failed to delete driver",
    });
  }
};
