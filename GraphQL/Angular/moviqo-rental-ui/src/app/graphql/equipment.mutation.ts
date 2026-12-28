import { gql } from 'apollo-angular';
export const ADD_EQUIPMENT = gql`
  mutation (
    $equipment_name: String!
    $category: String!
    $daily_rental_cost: Float!
    $availability_status: String!
  ) {
    addEquipment(
      equipment_name: $equipment_name
      category: $category
      daily_rental_cost: $daily_rental_cost
      availability_status: $availability_status
    ) {
      success
      message
    }
  }
`;
export const UPDATE_EQUIPMENT = gql`
  mutation (
    $equipment_id: Int!
    $equipment_name: String!
    $category: String!
    $daily_rental_cost: Float!
    $availability_status: String!
  ) {
    updateEquipment(
      equipment_id: $equipment_id
      equipment_name: $equipment_name
      category: $category
      daily_rental_cost: $daily_rental_cost
      availability_status: $availability_status
    ) {
      success
      message
    }
  }
`;
export const DELETE_EQUIPMENT = gql`
  mutation ($equipment_id: Int!) {
    deleteEquipment(equipment_id: $equipment_id) {
      success
      message
    }
  }
`;
    