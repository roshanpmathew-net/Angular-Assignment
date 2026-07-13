import { Component } from '@angular/core';
import { DashboardHeader } from './dashboard-header/dashboard-header';
import { ResumesComponent } from './resumes-component/resumes-component';

@Component({
  selector: 'app-dashboard',
  imports: [DashboardHeader, ResumesComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
