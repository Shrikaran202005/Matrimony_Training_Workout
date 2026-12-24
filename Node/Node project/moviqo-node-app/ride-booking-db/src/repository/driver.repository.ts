import { db } from "../config/db";
import { Driver } from "../models/driver.model";


export class DriverRepository {
  // GET ALL (with search, pagination, sorting)
  static async getAll(filters: any) {
    let query = "SELECT * FROM drivers WHERE 1=1";
    const values: any[] = [];


    // SEARCH
    if (filters.search) {
      query += " AND driver_name LIKE ?";
      values.push(`%${filters.search}%`);
    }


    // SORT
    if (filters.sortBy) {
      query += ` ORDER BY ${filters.sortBy} ${filters.order || "ASC"}`;
    }


    // PAGINATION
    if (filters.limit) {
      query += " LIMIT ?";
      values.push(Number(filters.limit));


      if (filters.offset) {
        query += " OFFSET ?";
        values.push(Number(filters.offset));
      }
    }


    const [rows] = await db.query(query, values);
    return rows;
  }


  // GET BY ID
  static async getById(id: number) {
    const [rows]: any = await db.query(
      "SELECT * FROM drivers WHERE driver_id = ?",
      [id],
    );
    return rows[0];
  }


  // CREATE
  static async create(driver: Driver) {
    console.log(driver)
    const [result]: any = await db.query(
      `INSERT INTO drivers
      (driver_name, email, phone, vehicle_type, license_number, experience_years, rating, city, is_available)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        driver.driver_name,
        driver.email,
        driver.phone,
        driver.vehicle_type,
        driver.license_number,
        driver.experience_years,
        driver.rating,
        driver.city,
        driver.is_available ?? true,
      ],
    );


    return result.insertId;
  }


  // UPDATE
  static async update(id: number, driver: Driver) {
    await db.query(
      `UPDATE drivers SET
        driver_name=?, email=?, phone=?, vehicle_type=?, license_number=?, experience_years=?, rating=?, city=?, is_available=?
       WHERE driver_id=?`,
      [
        driver.driver_name,
        driver.email,
        driver.phone,
        driver.vehicle_type,
        driver.license_number,
        driver.experience_years,
        driver.rating,
        driver.city,
        driver.is_available,
        id,
      ],
    );
  }


  // DELETE
  static async delete(id: number) {
    await db.query("DELETE FROM drivers WHERE driver_id = ?", [id]);
  }
}
