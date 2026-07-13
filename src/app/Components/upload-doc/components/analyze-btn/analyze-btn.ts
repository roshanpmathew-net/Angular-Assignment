import { Component, inject } from '@angular/core';
import { LucideSparkles } from '@lucide/angular';
import { UploadDocService } from '../../upload-doc.services';

@Component({
  selector: 'app-analyze-btn',
  imports: [LucideSparkles],
  templateUrl: './analyze-btn.html',
  styleUrl: './analyze-btn.css',
})
export class AnalyzeBtn {
  private docService = inject(UploadDocService);

  onAnalyze() {
    this.docService.analyzeApplication();
  }
}
