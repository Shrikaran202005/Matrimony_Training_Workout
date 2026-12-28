import { pool } from "../config/db";


export class EquipmentService {
  static async getAllEquipment() {
    console.log("in equipment services")
    const [rows] = await pool.query(`SELECT * FROM rental_equipment`);
    console.log([rows])
    return rows;
  }


  static async getEquipmentById(id: number) {
    const [rows] = await pool.query(
      `
      SELECT *
      FROM rental_equipment
      WHERE equipment_id = ?
      `,
      [id],
    );


    return rows;
  }


  static async addEquipment(equipment: any) {
    const [result] = await pool.query(
      `
      INSERT INTO rental_equipment
      (
        equipment_name,
        category,
        daily_rental_cost,
        availability_status
      )
      VALUES
      (?, ?, ?, ?)
      `,
      [
        equipment.equipment_name,
        equipment.category,
        equipment.daily_rental_cost,
        equipment.availability_status,
      ],
    );


    return result;
  }


  static async updateEquipment(id: number, equipment: any) {
    const [result] = await pool.query(
      `
      UPDATE rental_equipment
      SET
        equipment_name = ?,
        category = ?,
        daily_rental_cost = ?,
        availability_status = ?
      WHERE equipment_id = ?
      `,
      [
        equipment.equipment_name,
        equipment.category,
        equipment.daily_rental_cost,
        equipment.availability_status,
        id,
      ],
    );


    return result;
  }


  static async deleteEquipment(id: number) {
    const [result] = await pool.query(
      `
      DELETE FROM rental_equipment
      WHERE equipment_id = ?
      `,
      [id],
    );


    return result;
  }
}
