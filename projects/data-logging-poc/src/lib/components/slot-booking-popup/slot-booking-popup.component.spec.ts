import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SlotBookingPopupComponent } from './slot-booking-popup.component';
import { SlotBookedPopupComponent } from '../slot-booked-popup/slot-booked-popup.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule, TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';

fdescribe('SlotBookingPopupComponent', () => {
  let component: SlotBookingPopupComponent;
  let fixture: ComponentFixture<SlotBookingPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<SlotBookingPopupComponent>>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    const dialogRefSpyObj = jasmine.createSpyObj('MatDialogRef', ['close']);
    const matDialogSpyObj = jasmine.createSpyObj('MatDialog', ['open']);

    await TestBed.configureTestingModule({
      imports: [
        MatDialogModule,
        MatRadioModule,
        BrowserAnimationsModule,
        NoopAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader
          }
        })
      ],
      declarations: [SlotBookingPopupComponent],
      providers: [
        { provide: MatDialogRef, useValue: dialogRefSpyObj },
        { provide: MAT_DIALOG_DATA, useValue: { someData: 'testData' } },
        { provide: MatDialog, useValue: matDialogSpyObj }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SlotBookingPopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<SlotBookingPopupComponent>>;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should log data on init', () => {
    const consoleSpy = spyOn(console, 'log');
    component.ngOnInit();
    expect(consoleSpy).toHaveBeenCalledWith('check5', { someData: 'testData' });
  });

  it('should update selected value and workshop data on radio change', () => {
    const event = { value: 1 };
    component.onRadioChange(event, 1);
    expect(component.selectedValuee).toBe(1);
    expect(component.selectedWorkshopData).toEqual({
      name: "LA Fleet Service (Preferred Shop) 1233 Main Blvd Los Angeles CA 97665",
      schedule: "Monday 8th Jan - Parts to be delivered",
      number: 1,
      chasis_no: { someData: 'testData' }
    });
  });

  it('should close dialog and open new popup on button click', () => {
    component.selectedWorkshopData = {
      name: "Joe’s Garage 3222 Maple Ind Area Los Angeles CA 92337",
      schedule: "Friday 5th Jan - Parts available",
      number: 2,
      chasis_no: { someData: 'testData' }
    };
    component.onBtnClicked();
    expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
    expect(matDialogSpy.open).toHaveBeenCalledWith(SlotBookedPopupComponent, {
      data: { selectedWorkshopData: component.selectedWorkshopData }
    });
  });

  it('should close dialog on cancel click', () => {
    component.onCancleClicked();
    expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
  });
});
