import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinProgramPopupComponent } from './join-program-popup.component';

describe('JoinProgramPopupComponent', () => {
  let component: JoinProgramPopupComponent;
  let fixture: ComponentFixture<JoinProgramPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JoinProgramPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JoinProgramPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
