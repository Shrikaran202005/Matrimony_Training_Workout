import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ServiceRequestState } from '../models/service-request.state';
/*
export const selectServiceRequestState =
  createFeatureSelector<ServiceRequestState>('serviceRequest');
//select is for reading data
//dispatch is for modifying the data
export const selectTotalRequests = createSelector(
  selectServiceRequestState, //This is the input selector. It retrieves the feature state.


  (state) => state.totalRequests, //This is the projector function. It receives the selected feature state and returns its totalRequests property.
);*/


/*
  createFeatureSelector is an NgRx function that selects a feature state from the overall application state.






<ServiceRequestState> specifies the TypeScript type of that feature state.






'serviceRequest' is the registered key under which that feature state is stored.
  */


/*alternate way to write selector without featureselector*/
export const selectTotalRequests = createSelector(
  (state: { serviceRequest: ServiceRequestState }) => state.serviceRequest,


  (state) => state.totalRequests,
);
