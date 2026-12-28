import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Equipment } from '../models/equipment';

@Injectable({
  providedIn: 'root',
})
export class EquipmentService {
  private apiUrl = 'http://192.168.202.244:3000/api/equipment';

  private _equipmentList = signal<Equipment[]>([]);
  equipmentList = this._equipmentList.asReadonly();

  constructor(private http: HttpClient) {}

  loadEquipment() {
    this.http.get<Equipment[]>(this.apiUrl).subscribe({
      next: (data) => this._equipmentList.set(data),
      error: (err) => console.error(err),
    });
  }

  getEquipmentById(id: string) {
    return this.http.get<Equipment | Equipment[]>(`${this.apiUrl}/${id}`);
  }

  createEquipment(payload: Equipment) {
    return this.http.post(this.apiUrl, payload);
  }

  updateEquipment(id: string, payload: Equipment) {
    return this.http.put(`${this.apiUrl}/${id}`, payload);
  }

  deleteEquipment(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}