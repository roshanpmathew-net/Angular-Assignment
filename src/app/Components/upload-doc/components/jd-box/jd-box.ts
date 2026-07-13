import { Component, inject } from '@angular/core';
import { LucideBriefcaseBusiness, LucideFileText } from '@lucide/angular';
import { FormsModule } from '@angular/forms';
import { UploadDocService } from '../../upload-doc.services';

@Component({
  selector: 'app-jd-box',
  imports: [LucideBriefcaseBusiness, LucideFileText, FormsModule],
  templateUrl: './jd-box.html',
  styleUrl: './jd-box.css',
})
export class JdBox {
  private docService = inject(UploadDocService);
  jdText: string = '';
  jobTitle: string = '';

  onTextChange(value: string) {
    this.docService.setJdText(value);
  }

  onJobTitleChange(value: string) {
    this.docService.setJobTitle(value);
  }
}
