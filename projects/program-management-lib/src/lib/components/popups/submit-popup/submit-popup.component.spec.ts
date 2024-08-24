import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitPopupComponent } from './submit-popup.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('SubmitPopupComponent', () => {
  let component: SubmitPopupComponent;
  let fixture: ComponentFixture<SubmitPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SubmitPopupComponent ],
      imports: [TranslateModule.forRoot()],
      providers: [TranslateService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubmitPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
