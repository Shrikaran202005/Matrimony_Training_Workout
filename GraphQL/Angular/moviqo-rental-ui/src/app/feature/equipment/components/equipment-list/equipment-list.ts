import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

import { EquipmentGraphqlService } from '../../../../graphql/equipment.service';

@Component({
  selector: 'app-equipment-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
  ],
  templateUrl: './equipment-list.html',
  styleUrl: './equipment-list.css',
})
export class EquipmentList implements OnInit {
  private equipmentGraphqlService = inject(EquipmentGraphqlService);

  equipmentList = signal<any[]>([]);

  ngOnInit(): void {
  console.log('EquipmentList ngOnInit fired');
  this.equipmentGraphqlService.getAllEquipment().subscribe({
    next: (res: any) => {
      console.log('GraphQL response:', res);
      if (!res?.data?.getAllEquipment) return;
      this.equipmentList.set(res.data.getAllEquipment);
    },
    error: (err) => console.error('GraphQL Error:', err),
  });
} 
}