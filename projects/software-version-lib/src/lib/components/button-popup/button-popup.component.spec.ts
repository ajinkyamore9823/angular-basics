import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { of } from 'rxjs';
import { IntercomService } from 'common-lib';
import { ButtonPopupComponent } from './button-popup.component';
class MockIntercomService {
 getISub() {
   return of({ roles: ['role1'] });
 }
}
describe('ButtonPopupComponent', () => {
 let component: ButtonPopupComponent;
 let fixture: ComponentFixture<ButtonPopupComponent>;
 let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ButtonPopupComponent>>;
 let mockIntercomService: MockIntercomService;
 beforeEach(async () => {
   dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);
   mockIntercomService = new MockIntercomService();
   await TestBed.configureTestingModule({
     declarations: [ButtonPopupComponent],
     providers: [
       { provide: MatDialogRef, useValue: dialogRefSpy },
       { provide: IntercomService, useValue: mockIntercomService },
       { provide: MAT_DIALOG_DATA, useValue: { roles: [{ name: 'role1' }], show: true } }
     ]
   }).compileComponents();
 });
 beforeEach(() => {
   fixture = TestBed.createComponent(ButtonPopupComponent);
   component = fixture.componentInstance;
   fixture.detectChanges();
 });
 it('should create', () => {
   expect(component).toBeTruthy();
 });
 it('should initialize selectedRoles and show', () => {
   expect(component.selectedRoles).toEqual([]);
   expect(component.show).toBe(true);
 });
 it('should set radioOptions based on selected user role', () => {
   expect(component.radioOptions).toEqual({ name: 'role1' });
 });
 it('should close dialog and emit null on onCancleClicked', () => {
   component.onCancleClicked();
   expect(component.show).toBe(false);
   expect(dialogRefSpy.close).toHaveBeenCalledWith(null);
 });
 it('should close dialog with radioOptions and emit on onDone', () => {
   spyOn(component.OnSelectionDone, 'emit');
   component.onDone();
   expect(dialogRefSpy.close).toHaveBeenCalledWith(component.radioOptions);
   expect(component.OnSelectionDone.emit).toHaveBeenCalled();
 });
 it('should close dialog with empty object on onClose', () => {
   component.onClose();
   expect(dialogRefSpy.close).toHaveBeenCalledWith({});
 });
});