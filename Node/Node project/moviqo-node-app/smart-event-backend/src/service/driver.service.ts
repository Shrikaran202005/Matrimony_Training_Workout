import { Driver } from "../models/driver.model";
import dotenv from "dotenv";


dotenv.config();
const API_URL = "https://6b2b4236087af5a3abc9e89a.mockapi.io/moviqo/Drivers";
//https://6a17e0de1878294b597bfcac.mockapi.io/moviqo/drivers?driverid=101
//const API_URL = process.env.API_URL as string;
console.log(API_URL)
export class DriverService {
  static async getAllDrivers(): Promise<Driver[]> {
   // console.log("getalldrivers called")
   // console.log(API_URL);
    const response = await fetch(API_URL);
//console.log("driver service - getalldrivers()",API_URL)
console.log(response)
    if (!response.ok) {
      throw new Error("Failed to fetch drivers");
    }


    return await response.json();
  }


  static async getDriverById(id: string): Promise<Driver> {
    console.log("get driverbyid service = ", id);
    const url = `${API_URL}/?driverid=${id}`; // cleaner URL structure
    //https://yourmockid.mockapi.io/moviqo/drivers?driverid=101
    // console.log("API URL:", url);
    //console.log("get drive url = ",url)
    const response = await fetch(url);


    if (!response.ok) {
      throw new Error(`Driver not found for ID: ${id}`);
    }


    return await response.json();
  }


  static async createDriver(driver: Driver): Promise<Driver> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(driver),
     
    });


    if (!response.ok) {
      throw new Error("Failed to create driver");
    }


    return await response.json();
  }


  static async updateDriver(
    driverid: string,
    data: Partial<Driver>,
  ): Promise<Driver> {
    //find a particular driver is present
    const searchResponse = await fetch(`${API_URL}?driverid=${driverid}`);


    const drivers = await searchResponse.json();


    if (!drivers.length) {
      throw new Error("Driver not found");
    }


    //if present update the driver data
    const mockApiId = drivers[0].id;


    const updateResponse = await fetch(`${API_URL}/${mockApiId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });


    return await updateResponse.json();
  }


  // static async deleteDriver(id: string): Promise<void> {
  //   const response = await fetch(`APIURL/{id}`, {
  //     method: "DELETE",
  //   });


  //   if (!response.ok) {
  //     throw new Error("Failed to delete driver");
  //   }
  // }
  static async deleteDriver(driverid: string): Promise<void> {
    //checking the driver presence
    const searchResponse = await fetch(`${API_URL}?driverid=${driverid}`);


    const drivers = await searchResponse.json();


    if (!drivers.length) {
      throw new Error("Driver not found");
    }


    const driverID = drivers[0].id;


    //delete the driver
    const deleteResponse = await fetch(`${API_URL}/${driverID}`, {
      method: "DELETE",
    });


    if (!deleteResponse.ok) {
      throw new Error("Failed to delete driver");
    }
  }
};


