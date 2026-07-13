import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class UploadDocService {
  private resumeText: string = '';
  private jdText: string = '';
  private jobTitle: string = '';
  private FileUrl: string = '';

  constructor(private router: Router) {}

  setResumeText(text: string) {
    this.resumeText = text;
    console.log('Service Updated with Resume text(length): ', text.length);
  }

  setJdText(text: string) {
    this.jdText = text;
    console.log('Service updated with JD (length): ', text.length);
  }

  setJobTitle(text: string) {
    this.jobTitle = text;
    console.log('Service updated with Job Title (length): ', text.length);
  }

  setFileUrl(url: string) {
    this.FileUrl = url;
  }

  analyzeApplication() {
    console.log('----Triggering Analysis----');
    console.log('Resume Content:', this.resumeText || '[No Resume Uploaded]');
    console.log('Job Description:', this.jdText || '[No Job Description Entered]');

    if (!this.resumeText || !this.jdText) {
      console.warn('Please provide both a resume and a job desc');
    } else {
      localStorage.setItem('resume', this.resumeText);
      localStorage.setItem('job-desc', this.jdText);
      localStorage.setItem('job-title', this.jobTitle);
      localStorage.setItem('file-url', this.FileUrl);

      this.router.navigate(['/analysis']);
    }
  }
}
