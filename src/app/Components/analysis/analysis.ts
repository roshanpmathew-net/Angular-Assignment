import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PdfViewer } from './pdf-viewer/pdf-viewer';
import { AnalyticsComponent } from './analytics-component/analytics-component';
import { SkillsComponent } from './skills-component/skills-component';
import { KeywordFreqComponent } from './keyword-freq-component/keyword-freq-component';
import { AnalyticsHeader } from './analytics-header/analytics-header';
@Component({
  selector: 'app-analysis',
  imports: [
    CommonModule,
    PdfViewer,
    AnalyticsComponent,
    SkillsComponent,
    KeywordFreqComponent,
    AnalyticsHeader,
  ],
  templateUrl: './analysis.html',
  styleUrl: './analysis.css',
})
export class Analysis implements OnInit {
  resumeText: string = '';
  jdText: string = '';
  jobTitle: string = '';
  fileUrl: string = '';
  activeTab: 'overview' | 'skills' | 'keywords' = 'overview';

  ngOnInit(): void {
    this.resumeText = localStorage.getItem('resume') || '';
    this.jdText = localStorage.getItem('job-desc') || '';
    this.jobTitle = localStorage.getItem('job-title') || '';
    this.fileUrl = localStorage.getItem('file-url') || '';
  }
}
