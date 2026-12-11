import { createReducer, on } from '@ngrx/store';
import { initialState } from '../models/service-request.state';
import { requestElectricity, requestGarbage, requestWater } from '../action/service-request.actions';


export const serviceRequestReducer =
  createReducer(


    initialState,


    on(
      requestWater,
      state => ({
        ...state,
        totalRequests: state.totalRequests + 1
      })
    ),


    on(
      requestElectricity,
      state => ({
        ...state,
        totalRequests: state.totalRequests + 1
      })
    ),


    on(
      requestGarbage,
      state => ({
        ...state,
        totalRequests: state.totalRequests + 1
      })
    )


  );
