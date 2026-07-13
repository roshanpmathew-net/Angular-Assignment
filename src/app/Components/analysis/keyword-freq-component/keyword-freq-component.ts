import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-keyword-freq-component',
  imports: [CommonModule],
  templateUrl: './keyword-freq-component.html',
  styleUrl: './keyword-freq-component.css',
})
export class KeywordFreqComponent {
  keywordFrequency = [
    { word: 'Design Systems', count: 5 },
    { word: 'User Research', count: 3 },
    { word: 'Prototyping', count: 2 }
  ];
}
