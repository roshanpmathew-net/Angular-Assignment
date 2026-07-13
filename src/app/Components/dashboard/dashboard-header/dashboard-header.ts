import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideFileText, LucideTrendingUp, LucideStar, LucidePlus } from '@lucide/angular';

@Component({
  selector: 'app-dashboard-header',
  imports: [RouterLink, LucideFileText, LucideTrendingUp, LucideStar, LucidePlus],
  templateUrl: './dashboard-header.html',
  styleUrl: './dashboard-header.css',
})
export class DashboardHeader {
  name = 'Roshan';
}
