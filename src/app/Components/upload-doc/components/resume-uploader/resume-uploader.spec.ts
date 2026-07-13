import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumeUploader } from './resume-uploader';

describe('ResumeUploader', () => {
  let component: ResumeUploader;
  let fixture: ComponentFixture<ResumeUploader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResumeUploader],
    }).compileComponents();

    fixture = TestBed.createComponent(ResumeUploader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
