import { Routes } from '@angular/router';
import { EquipmentList } from './features/equipment/components/equipment-list/equipment-list';
import { EquipmentForm } from './features/equipment/components/equipment-form/equipment-form';

export const routes: Routes = [
  { path: '', redirectTo: 'equipment', pathMatch: 'full' },

  { path: 'equipment', component: EquipmentList },
  { path: 'equipment/add', component: EquipmentForm },
  { path: 'equipment/edit/:id', component: EquipmentForm },
];
