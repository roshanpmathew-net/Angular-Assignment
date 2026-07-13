import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyzeBtn } from './analyze-btn';

describe('AnalyzeBtn', () => {
  let component: AnalyzeBtn;
  let fixture: ComponentFixture<AnalyzeBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyzeBtn],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyzeBtn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
