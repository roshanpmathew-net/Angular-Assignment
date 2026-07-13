import {
  Component,
  input,
  ElementRef,
  viewChild,
  ViewEncapsulation,
  effect,
  signal,
  inject,
} from '@angular/core';

import * as pdfjsLib from 'pdfjs-dist';
import { TextLayer } from 'pdfjs-dist';
import { ThemeService } from '../../../services/theme-service';

@Component({
  selector: 'app-pdf-viewer',
  imports: [],
  templateUrl: './pdf-viewer.html',
  styleUrl: './pdf-viewer.css',
  encapsulation: ViewEncapsulation.None,
})
export class PdfViewer {
  themeService = inject(ThemeService);
  matchwords = ['SQL', 'AWS', 'TypeScript'];
  notmatchWords = ['Java', 'JavaScript', 'MongoDBS', 'LangGraph'];

  fileUrl = input<string>('');

  textLayer = viewChild<ElementRef<HTMLDivElement>>('textLayer');

  viewerWidth = signal(0);
  viewerHeight = signal(0);

  constructor() {
    effect(() => {
      const url = this.fileUrl();
      const textLayerEl = this.textLayer();
      if (url && textLayerEl) {
        this.renderPdf(url);
      }
    });

    effect(() => {
      const isDark = this.themeService.isDark();
      const textLayerEl = this.textLayer();
      if (textLayerEl) {
        const textLayerDiv = textLayerEl.nativeElement;
        textLayerDiv.classList.remove('resume-preview', 'resume-preview-dark');
        textLayerDiv.classList.add(isDark ? 'resume-preview-dark' : 'resume-preview');
      }
    });
  }

  async renderPdf(url: string) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/6.1.200/pdf.worker.min.mjs';

    const pdf = await pdfjsLib.getDocument({
      url,
    }).promise;

    const page = await pdf.getPage(1);

    const viewport = page.getViewport({
      scale: 1.2,
    });

    this.viewerWidth.set(viewport.width);
    this.viewerHeight.set(viewport.height);

    const textContent = await page.getTextContent();

    const textLayerDiv = this.textLayer()!.nativeElement;

    textLayerDiv.innerHTML = '';

    textLayerDiv.style.width = `${viewport.width}px`;
    textLayerDiv.style.height = `${viewport.height}px`;

    textLayerDiv.style.setProperty('--scale-factor', viewport.scale.toString());

    textLayerDiv.style.setProperty('--total-scale-factor', viewport.scale.toString());

    await new TextLayer({
      textContentSource: textContent,
      container: textLayerDiv,
      viewport,
    }).render();

    // console.log(textContent);

    requestAnimationFrame(() => {
      textLayerDiv.style.width = `${viewport.width}px`;
      textLayerDiv.style.height = `${viewport.height}px`;

      const matched = new Set(this.matchwords.map((word) => word.toLowerCase()));

      const notmatched = new Set(this.notmatchWords.map((word) => word.toLowerCase()));

      const spans = textLayerDiv.querySelectorAll('span');

      spans.forEach((span) => {
        const text = span.textContent?.split(' ') as string[];
        // console.log(text);
        // console.log(span.textContent);

        text.forEach((word) => {
          const normalizedWord = word.replace(/[,.;:!?]+$/g, '').toLowerCase();

          if (normalizedWord && matched.has(normalizedWord)) {
            span.classList.add('matched');
          }
        });
        text.forEach((word) => {
          const normalizedWord = word.replace(/[,.;:!?]+$/g, '').toLowerCase();

          if (normalizedWord && notmatched.has(normalizedWord)) {
            span.classList.add('missing');
          }
        });
      });
    });
  }
}
