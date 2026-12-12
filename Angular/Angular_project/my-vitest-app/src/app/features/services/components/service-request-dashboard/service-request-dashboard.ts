import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-service-request-dashboard',
  imports: [  CommonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    MatSnackBarModule,
    MatChipsModule,
],
  templateUrl: './service-request-dashboard.html',
  styleUrl: './service-request-dashboard.css',
})
export class ServiceRequestDashboard {
  displayedColumns: string[] = ['requestId', 'issue', 'customer', 'city', 'status', 'action'];


  serviceRequests = [
    {
      requestId: 'SR101',
      issue: 'Leaking Pipe',
      customer: 'Arun',
      city: 'Chennai',
      status: 'Open',
    },
    {
      requestId: 'SR102',
      issue: 'Electrical Repair',
      customer: 'Divya',
      city: 'Bangalore',
      status: 'Assigned',
    },
    {
      requestId: 'SR103',
      issue: 'House Cleaning',
      customer: 'Karthik',
      city: 'Hyderabad',
      status: 'Completed',
    },
  ];


  constructor(private snackBar: MatSnackBar) {}


  assignRequest(requestId: string) {
    this.snackBar.open(`Request ${requestId} Assigned Successfully`, 'Close', {
      duration: 3000,
    });
  }

}
