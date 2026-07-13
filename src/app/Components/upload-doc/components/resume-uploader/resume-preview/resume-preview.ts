import { Component, Input, OnChanges, SimpleChanges, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DecimalPipe } from '@angular/common';
import { UploadDocService } from '../../../upload-doc.services';
@Component({
  selector: 'app-resume-preview',
  imports: [DecimalPipe],
  templateUrl: './resume-preview.html',
  styleUrl: './resume-preview.css',
})
export class ResumePreview {
  @Input() file: File | null = null;
  fileUrl: SafeResourceUrl | null = null;

  private docService = inject(UploadDocService);

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['file'] && this.file) {
      const objectUrl = URL.createObjectURL(this.file);
      this.fileUrl = this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);

      const reader = new FileReader();
      reader.onload = () => {
        const base64Url = reader.result as string;
        this.docService.setFileUrl(base64Url);
      };
      reader.readAsDataURL(this.file);
    }
  }
}
