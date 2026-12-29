import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
  query {
    getAllEquipment {
      equipment_id
      equipment_name
      category
      daily_rental_cost
      availability_status
    }
  }
`;

export const GET_EQUIPMENT_BY_ID = gql`
  query ($id: Int!) {
    getEquipmentById(id: $id) {
      equipment_id
      equipment_name
      category
      daily_rental_cost
      availability_status
    }
  }
`;