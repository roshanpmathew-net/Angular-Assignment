import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeywordFreqComponent } from './keyword-freq-component';

describe('KeywordFreqComponent', () => {
  let component: KeywordFreqComponent;
  let fixture: ComponentFixture<KeywordFreqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeywordFreqComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KeywordFreqComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
