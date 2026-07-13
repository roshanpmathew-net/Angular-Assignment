import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JdBox } from './jd-box';

describe('JdBox', () => {
  let component: JdBox;
  let fixture: ComponentFixture<JdBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JdBox],
    }).compileComponents();

    fixture = TestBed.createComponent(JdBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
