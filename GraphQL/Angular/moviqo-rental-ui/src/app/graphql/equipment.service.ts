import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { GET_ALL_EQUIPMENT } from './equipment.query';

@Injectable({
  providedIn: 'root',
})
export class EquipmentGraphqlService {
  constructor(private apollo: Apollo) {}

  getAllEquipment() {
    return this.apollo.query({
      query: GET_ALL_EQUIPMENT,
      fetchPolicy: 'network-only',
    });
  }
}