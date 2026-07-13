import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-analytics-header',
  imports: [],
  templateUrl: './analytics-header.html',
  styleUrl: './analytics-header.css',
})
export class AnalyticsHeader {
  @Input() Header: string = '';
}
