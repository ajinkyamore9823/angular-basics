import { ComponentFixture, TestBed, fakeAsync, tick } from "@angular/core/testing";
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatDialog } from "@angular/material/dialog";
import { SlotBookedPopupComponent, SlotBookedPopupComponent1 } from './slot-booked-popup.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule, TranslateLoader, TranslateService } from '@ngx-translate/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';

// Mock Translate Loader
export class FakeLoader implements TranslateLoader {
  getTranslation(lang: string) {
    return of({ "KEY": "value" });
  }
}

fdescribe('SlotBookedPopupComponent', () => {
  let component: SlotBookedPopupComponent;
  let fixture: ComponentFixture<SlotBookedPopupComponent>;
  let dialog: MatDialog;
  let dialogRef: MatDialogRef<SlotBookedPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SlotBookedPopupComponent ],
      imports: [
        MatDialogModule, 
        BrowserAnimationsModule, 
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: FakeLoader }
        })
      ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { selectedWorkshopData: { chasis_no: '12345' } } },
        { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } },
        MatDialog,
        TranslateService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SlotBookedPopupComponent);
    component = fixture.componentInstance;
    dialog = TestBed.inject(MatDialog);
    dialogRef = TestBed.inject(MatDialogRef);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should log the selected workshop data on init', () => {
    spyOn(console, 'log');
    component.ngOnInit();
    expect(console.log).toHaveBeenCalledWith('check6666', { chasis_no: '12345' });
  });

  it('should close the dialog and open a new one after 10 seconds on OK click', fakeAsync(() => {
    spyOn(dialog, 'open').and.returnValue({ afterClosed: () => ({ subscribe: () => {} }) } as any);

    component.onOkClicked();
    expect(dialogRef.close).toHaveBeenCalled();

    tick(10000);
    expect(dialog.open).toHaveBeenCalledWith(SlotBookedPopupComponent1, {
      data: { chasis_no: '12345' }
    });
  }));
});

describe('SlotBookedPopupComponent1', () => {
  let component: SlotBookedPopupComponent1;
  let fixture: ComponentFixture<SlotBookedPopupComponent1>;
  let dialogRef: MatDialogRef<SlotBookedPopupComponent1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SlotBookedPopupComponent1 ],
      imports: [
        MatDialogModule, 
        BrowserAnimationsModule, 
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: FakeLoader }
        })
      ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { chasis_no: '12345' } },
        { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SlotBookedPopupComponent1);
    component = fixture.componentInstance;
    dialogRef = TestBed.inject(MatDialogRef);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close the dialog on OK click', () => {
    component.onOkayClicked();
    expect(dialogRef.close).toHaveBeenCalled();
  });
});
