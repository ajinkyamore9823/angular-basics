import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { LoginCheckPopupComponent } from './login-check-popup.component';
import { LoginSsoServiceService } from '../../authentication/login-sso-service.service';

describe('LoginCheckPopupComponent', () => {
  let component: LoginCheckPopupComponent;
  let fixture: ComponentFixture<LoginCheckPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<LoginCheckPopupComponent>>;
  let loginSsoServiceSpy: jasmine.SpyObj<LoginSsoServiceService>;

  beforeEach(async () => {
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);
    loginSsoServiceSpy = jasmine.createSpyObj('LoginSsoServiceService', ['switchRealm']);

    
    await TestBed.configureTestingModule({
      declarations: [LoginCheckPopupComponent],
      providers: [
        { provide: MatDialogRef, useValue: dialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: LoginSsoServiceService, useValue: loginSsoServiceSpy }
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginCheckPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
