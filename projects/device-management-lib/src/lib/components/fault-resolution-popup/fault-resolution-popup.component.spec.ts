import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaultResolutionPopupComponent } from './fault-resolution-popup.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

class MatDialogRefMock {
  close() {}
}

describe('FaultResolutionPopupComponent', () => {
  let component: FaultResolutionPopupComponent;
  let fixture: ComponentFixture<FaultResolutionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatDialogModule,TranslateModule.forRoot()],
      declarations: [FaultResolutionPopupComponent],
      providers: [{ provide: MatDialogRef, useClass: MatDialogRefMock },
      { provide: MAT_DIALOG_DATA, useValue: {} }]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FaultResolutionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
  expect(component).toBeTruthy();
  });
});
