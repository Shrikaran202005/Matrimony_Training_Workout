import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { EquipmentService } from '../../services/equipment.service';

@Component({
  selector: 'app-equipment-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTooltipModule,
    MatSnackBarModule,
  ],
  templateUrl: './equipment-list.html',
})
export class EquipmentList implements OnInit {
  private equipmentService = inject(EquipmentService);
  private snackBar = inject(MatSnackBar);

  equipmentList = this.equipmentService.equipmentList;

  displayedColumns = [
    'equipment_id',
    'equipment_name',
    'category',
    'daily_rental_cost',
    'availability_status',
    'actions',
  ];

  ngOnInit(): void {
    this.equipmentService.loadEquipment();
  }

  delete(id: number) {
    this.equipmentService.deleteEquipment(id.toString()).subscribe(() => {
      this.snackBar.open('Equipment deleted successfully', 'Close', { duration: 3000 });

      this.equipmentService.loadEquipment();
    });
  }
}
