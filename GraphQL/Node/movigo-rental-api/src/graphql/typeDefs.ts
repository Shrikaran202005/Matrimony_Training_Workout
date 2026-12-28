export const typeDefs = `#graphql


  type Equipment {
    equipment_id: Int!
    equipment_name: String!
    category: String!
    daily_rental_cost: Float!
    availability_status: String!
  }


  type EquipmentResponse {
    success: Boolean!
    message: String!
    equipment: Equipment
  }


  type DeleteEquipmentResponse {
    success: Boolean!
    message: String!
  }


  type Query {
    getAllEquipment(
      limit: Int
      offset: Int
    ): [Equipment]


    getEquipmentById(
      id: Int!
    ): Equipment


    getEquipmentByCategory(
      category: String!
    ): [Equipment]
   
  }


  type Mutation {
    addEquipment(
      equipment_name: String!
      category: String!
      daily_rental_cost: Float!
      availability_status: String!
    ): EquipmentResponse


    updateEquipment(
      equipment_id: Int!
      equipment_name: String!
      category: String!
      daily_rental_cost: Float!
      availability_status: String!
    ): EquipmentResponse


    deleteEquipment(
      equipment_id: Int!
    ): DeleteEquipmentResponse
  }


  type Subscription {
    equipmentAdded: Equipment
  }
`;
