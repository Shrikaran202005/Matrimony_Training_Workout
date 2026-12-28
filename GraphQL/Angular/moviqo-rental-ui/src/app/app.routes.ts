import { Routes } from '@angular/router';
import { EquipmentForm } from './feature/equipment/components/equipment-form/equipment-form';
import { EquipmentList } from './feature/equipment/components/equipment-list/equipment-list';

export const routes: Routes = [
     { path: '', redirectTo: 'equipment', pathMatch: 'full' },


  { path: 'equipment', component: EquipmentList },
  { path: 'equipment/add', component: EquipmentForm },
  { path: 'equipment/edit/:id', component: EquipmentForm },

];
