import { Component } from '@angular/core';
import { JdBox } from './components/jd-box/jd-box';
import { ResumeUploader } from './components/resume-uploader/resume-uploader';
import { AnalyzeBtn } from './components/analyze-btn/analyze-btn';

@Component({
  selector: 'app-upload-doc',
  imports: [JdBox, ResumeUploader, AnalyzeBtn],
  templateUrl: './upload-doc.html',
  styleUrl: './upload-doc.css',
})
export class UploadDoc {}
