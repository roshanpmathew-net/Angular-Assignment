import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics-component',
  imports: [CommonModule],
  templateUrl: './analytics-component.html',
  styleUrl: './analytics-component.css',
})
export class AnalyticsComponent {
  matchScore: number = 82;
  skillsMatched: number = 14;
  skillsMissing: number = 6;
  keywordMatchPct: number = 78;
  readability: string = 'High';
}
