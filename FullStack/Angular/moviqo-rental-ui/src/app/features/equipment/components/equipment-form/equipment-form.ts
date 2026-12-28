import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EquipmentService } from '../../services/equipment.service';
import { Equipment } from '../../models/equipment';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-equipment-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatSnackBarModule,
  ],
  templateUrl: './equipment-form.html',
})
export class EquipmentForm implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private equipmentService = inject(EquipmentService);
  private snackBar = inject(MatSnackBar);

  equipmentForm!: FormGroup;
  equipmentId: string | null = null;
  isEditMode = false;

  ngOnInit(): void {
    debugger;
    this.equipmentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      status: ['AVAILABLE', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      description: [''],
    });

    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      debugger
      if (id) {
        this.isEditMode = true;
        this.equipmentId = id;
        debugger

        this.equipmentService.getEquipmentById(id).subscribe((res: any) => {
          const data = Array.isArray(res) ? res[0] : res;

          this.equipmentForm.patchValue({
            name: data.equipment_name,
            category: data.category,
            status: data.availability_status,
            price: data.daily_rental_cost,
            description: '',
          });
        });
      }
    });
  }

  onSubmit() {
    if (this.equipmentForm.invalid) return;

    const form = this.equipmentForm.value;
    debugger
    const payload: Equipment = {
      equipment_name: form.name,
      category: form.category,
      availability_status: form.status,
      daily_rental_cost: form.price,
    };

    if (this.isEditMode && this.equipmentId) {
      this.equipmentService.updateEquipment(this.equipmentId, payload).subscribe(() => {
        this.snackBar.open('Equipment updated successfully', 'Close', { duration: 3000 });

        this.router.navigate(['/equipment']);
      });
    } else {
      this.equipmentService.createEquipment(payload).subscribe(() => {
        this.snackBar.open('Equipment created successfully', 'Close', { duration: 3000 });

        this.router.navigate(['/equipment']);
      });
    }
  }
}
