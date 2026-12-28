import { pool } from "../config/db";
import { pubsub, EQUIPMENT_ADDED } from "./publishsubscription";


export const resolvers = {
  Query: {
    getAllEquipment: async (
      _: any,
      args: {
        limit?: number;
        offset?: number;
      },
    ) => {
      const limit = args.limit ?? 10;
      const offset = args.offset ?? 0;


      const [rows] = await pool.query(
        `
        SELECT *
        FROM rental_equipment
        LIMIT ?
        OFFSET ?
        `,
        [limit, offset],
      );


      return rows;
    },


    getEquipmentById: async (_: any, args: { id: number }) => {
      const [rows]: any = await pool.query(
        `
        SELECT *
        FROM rental_equipment
        WHERE equipment_id = ?
        `,
        [args.id],
      );


      return rows[0] ?? null;
    },


    getEquipmentByCategory: async (_: any, args: { category: string }) => {
      const [rows] = await pool.query(
        `
        SELECT *
        FROM rental_equipment
        WHERE category = ?
        `,
        [args.category],
      );


      return rows;
    },
  },


  Mutation: {
    addEquipment: async (_: any, args: any) => {
      try {
        const [result]: any = await pool.query(
          `
          INSERT INTO rental_equipment
          (
            equipment_name,
            category,
            daily_rental_cost,
            availability_status
          )
          VALUES (?, ?, ?, ?)
          `,
          [
            args.equipment_name,
            args.category,
            args.daily_rental_cost,
            args.availability_status,
          ],
        );


        const newEquipment = {
          equipment_id: result.insertId,
          equipment_name: args.equipment_name,
          category: args.category,
          daily_rental_cost: args.daily_rental_cost,
          availability_status: args.availability_status,
        };


        // Notify all subscribers
        await pubsub.publish(EQUIPMENT_ADDED, {
          equipmentAdded: newEquipment,
        });


        console.log("Published Equipment:", newEquipment);


        return {
          success: true,
          message: "Equipment added successfully",
          equipment: newEquipment,
        };
      } catch (error: any) {
        console.error("addEquipment error:", error);
        return {
          success: false,
          message: error.message,
          equipment: null,
        };
      }
    },


    updateEquipment: async (_: any, args: any) => {
      try {
        const [existing]: any = await pool.query(
          `
          SELECT *
          FROM rental_equipment
          WHERE equipment_id = ?
          `,
          [args.equipment_id],
        );


        if (existing.length === 0) {
          return {
            success: false,
            message: `Equipment ${args.equipment_id} not found`,
            equipment: null,
          };
        }


        await pool.query(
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
            args.equipment_name,
            args.category,
            args.daily_rental_cost,
            args.availability_status,
            args.equipment_id,
          ],
        );


        const [updated]: any = await pool.query(
          `
          SELECT *
          FROM rental_equipment
          WHERE equipment_id = ?
          `,
          [args.equipment_id],
        );


        return {
          success: true,
          message: "Equipment updated successfully",
          equipment: updated[0],
        };
      } catch (error: any) {
        console.error("updateEquipment error:", error);
        return {
          success: false,
          message: error.message,
          equipment: null,
        };
      }
    },


    deleteEquipment: async (
      _: any,
      { equipment_id }: { equipment_id: number },
    ) => {
      try {
        const [result]: any = await pool.query(
          `
          DELETE FROM rental_equipment
          WHERE equipment_id = ?
          `,
          [equipment_id],
        );


        if (result.affectedRows === 0) {
          return {
            success: false,
            message: `Equipment ${equipment_id} not found`,
          };
        }


        return {
          success: true,
          message: `Equipment ${equipment_id} deleted successfully`,
        };
      } catch (error: any) {
        console.error("deleteEquipment error:", error);
        return {
          success: false,
          message: error.message,
        };
      }
    },
  },


  Subscription: {
    equipmentAdded: {
      subscribe: () => {
        console.log("Client subscribed to equipmentAdded");
        return pubsub.asyncIterator([EQUIPMENT_ADDED]);
      },
    },
  },
};
