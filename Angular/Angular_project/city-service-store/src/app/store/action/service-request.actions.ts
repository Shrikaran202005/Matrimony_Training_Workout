import { createAction } from '@ngrx/store';


export const requestWater =
  createAction('[Service] Request Water');


export const requestElectricity =
  createAction('[Service] Request Electricity');


export const requestGarbage =
  createAction('[Service] Request Garbage');
