import { Component, inject } from '@angular/core';
import { LucideFileText, LucidePaperclip, LucideCloudUpload, LucideEye } from '@lucide/angular';
import { ResumePreview } from './resume-preview/resume-preview';
import { UploadDocService } from '../../upload-doc.services';

@Component({
  selector: 'app-resume-uploader',
  imports: [LucideFileText, LucidePaperclip, LucideCloudUpload, LucideEye, ResumePreview],
  templateUrl: './resume-uploader.html',
  styleUrl: './resume-uploader.css',
})
export class ResumeUploader {
  selectedFile: File | null = null;

  private uploadService = inject(UploadDocService);

  async onFileSelect(e: Event) {
    const targetFile = e.target as HTMLInputElement;

    if (targetFile.files?.length) {
      this.selectedFile = targetFile.files[0];
      await this.extractText(this.selectedFile);
    }
  }

  ondragover(event: DragEvent) {
    event.preventDefault();
  }

  ondragleave(event: DragEvent) {
    event.preventDefault();
  }

  async ondrop(e: DragEvent) {
    e.preventDefault();

    if (e.dataTransfer?.files.length) {
      this.selectedFile = e.dataTransfer.files[0];
      await this.extractText(this.selectedFile);
    }
  }

  async extractText(file: File) {
    console.log('Extracting text from:', file.name);

    if (file.type === 'application/pdf') {
      const pdfjsLib = (window as any).pdfjsLib;
      if (!pdfjsLib) {
        console.error('PDF.js library is not loaded.');
        return;
      }

      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/6.1.200/pdf.worker.min.mjs';

      try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let text = '';

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item: any) => item.str).join(' ') + '\n';
        }

        // console.log('Extracted PDF Text:\n', text.trim());
        this.uploadService.setResumeText(text);
      } catch (error) {
        console.error('Failed to parse PDF:', error);
      }
    } else if (file.type === 'text/plain') {
      try {
        const text = await file.text();
        // console.log('Extracted Plain Text:\n', text.trim());
        this.uploadService.setResumeText(text);
      } catch (error) {
        console.error('Failed to read text file:', error);
      }
    } else {
      console.warn('Unsupported file type for text extraction:', file.type);
    }
  }
}
