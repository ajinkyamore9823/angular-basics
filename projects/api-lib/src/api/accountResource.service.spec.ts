import { TestBed } from '@angular/core/testing';
import { AccountResourceService } from "./accountResource.service";
import { HttpClient } from '@angular/common/http';
import { BASE_PATH, Configuration, CreateRoleDTO, LoginUserDTO, ResetEmailDTO, ReTokenDTO, TenantDTO, TenantUpdateDTO, UpdateRoleRequestDTO, UserAccountDTO, UserPasswordResetDto, UserRegisterDTO, VerifyUserOtp } from 'api-lib';
import { AccountSettingsReqDTO } from '../model/accountSettingsReqDTO';

describe("AccountResourceService", () => {
  let service: AccountResourceService;

  const httpClientStub = ()=>({
    post:(url,param1,object) =>({}),
    get:(url,param1) =>({}),
    delete:(url,param1) =>({}),
    patch:(url,param1) =>({}),
    put:(url,param1,object) =>({}),
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers : [
        AccountResourceService,
        { provide: HttpClient, useFactory: httpClientStub },
        { provide: BASE_PATH, useValue: 'http://example.com/api/' },
        { provide: Configuration, useValue: {  } }
      ]
    });
    service = TestBed.inject(AccountResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });

  it('should handle canConsumeForm method call', () => {
    service['canConsumeForm'](['multipart/form-data']);
    service['canConsumeForm']([]);
  });

  it('should handle createNewRoleUsingPOST method call',()=>{
    const newRoleDetails:CreateRoleDTO = {
      authorities: ['auth1','auth2'],
      customerId: 1,
      description: 'desc',
      name: 'Abhi'
    }
    service.createNewRoleUsingPOST(newRoleDetails)

    const newRoleDetails2:CreateRoleDTO = null;
    expect(() => service.createNewRoleUsingPOST(newRoleDetails2)).toThrowError('Required parameter newRoleDetails was null or undefined when calling createNewRoleUsingPOST.');
  });

  it('should handle getPreferredLanguageUsingGET method call',()=>{
    service.getPreferredLanguageUsingGET();
  });

  it('should handle updateAccountSettingsUsingPOST method call',()=>{
    const reqObj:AccountSettingsReqDTO = {
      address: 'string',
      email: 'string',
      phoneNo: 'string',
      preferredLang: 'string',
      unitConversion: {
        userId:71,
        userPrefs:[
          {unit:'KM',unitType:'KM'}
        ]
      },
      userId: 71,
      }
    service.updateAccountSettingsUsingPOST(reqObj)

    const reqObj2:AccountSettingsReqDTO = null;
    expect(() => service.updateAccountSettingsUsingPOST(reqObj2)).toThrowError('Required parameter accountSettingsRequestDTO was null or undefined when calling updateAccountSettingsUsingPOST.');
  });

  it('should handle getAccountDetailsUsingGET method call',()=>{
    service.getAccountDetailsUsingGET();
  });

  it('should handle deleteUserUsingDELETE method call',()=>{
    service.deleteUserUsingDELETE('abhi');
    expect(() => service.deleteUserUsingDELETE(null)).toThrowError('Required parameter userName was null or undefined when calling deleteUserUsingDELETE.');
  });

  it('should handle createTenantUsingPOST method call',()=>{
    const mocktenant:TenantDTO = {
      tenantName: 'mock tenant',
      tenantUri: 'mocktenant.com'
    }
    service.createTenantUsingPOST(mocktenant)

    expect(() => service.createTenantUsingPOST(null)).toThrowError('Required parameter tenantDTO was null or undefined when calling createTenantUsingPOST.');
  });

  it('should handle deleteRoleUsingDELETE method call',()=>{
    service.deleteRoleUsingDELETE(1);
    expect(() => service.deleteRoleUsingDELETE(null)).toThrowError('Required parameter roleId was null or undefined when calling deleteRoleUsingDELETE.');
  });

  it('should handle getAccountUsingGET method call',()=>{
    service.getAccountUsingGET();
  });

  it('should handle getAllTenantUsingGET method call',()=>{
    service.getAllTenantUsingGET(1,2,['a']);
  });

  it('should handle getAuthorityGroupsUsingGET method call',()=>{
    service.getAuthorityGroupsUsingGET();
  });

  it('should handle getTenantByIdUsingGET method call',()=>{
    service.getTenantByIdUsingGET(1);
    expect(() => service.getTenantByIdUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getTenantByIdUsingGET.');
  });

  it('should handle getTokenByRefreshTokenUsingPOST method call',()=>{
    const mockData:ReTokenDTO = {
      refreshToken: ''
    }
    service.getTokenByRefreshTokenUsingPOST(mockData);
    expect(() => service.getTokenByRefreshTokenUsingPOST(null)).toThrowError('Required parameter reToken was null or undefined when calling getTokenByRefreshTokenUsingPOST.');
  });

  it('should handle isValidDashboardUsingGET method call',()=>{
    service.isValidDashboardUsingGET('fleet dashboard');
    expect(() => service.isValidDashboardUsingGET(null)).toThrowError('Required parameter dashboard was null or undefined when calling isValidDashboardUsingGET.');
  });

  it('should handle partialupdateLoggedInUserProfileDetailsUsingPATCH method call',()=>{
    const mockData:UserAccountDTO = {
      firstName: '',
      lastName: ''
    }
    service.partialupdateLoggedInUserProfileDetailsUsingPATCH(mockData);
    expect(() => service.partialupdateLoggedInUserProfileDetailsUsingPATCH(null)).toThrowError('Required parameter userAccountDTO was null or undefined when calling partialupdateLoggedInUserProfileDetailsUsingPATCH.');
  });

  it('should handle partialupdateTenantUsingPATCH method call',()=>{
    const mockData:TenantUpdateDTO = {
      tenantId: 1
    }
    service.partialupdateTenantUsingPATCH(mockData);
    expect(() => service.partialupdateTenantUsingPATCH(null)).toThrowError('Required parameter tenantUpdateDTO was null or undefined when calling partialupdateTenantUsingPATCH.');
  });

  it('should handle registerAccountUsingPOST method call',()=>{
    const mockData:UserRegisterDTO = {
      email: '',
      firstName: '',
      lastName: '',
      login: '',
      tenantId: 1,
      userDetails: ''
    }
    service.registerAccountUsingPOST(mockData);
    expect(() => service.registerAccountUsingPOST(null)).toThrowError('Required parameter userDTO was null or undefined when calling registerAccountUsingPOST.');
  });

  it('should handle resetPasswordEmailUsingPOST method call',()=>{
    const mockData:ResetEmailDTO = {
      email: ''
    }
    service.resetPasswordEmailUsingPOST(mockData);
    expect(() => service.resetPasswordEmailUsingPOST(null)).toThrowError('Required parameter user was null or undefined when calling resetPasswordEmailUsingPOST.');
  });

  it('should handle sendEmailUsingGET method call',()=>{
    service.sendEmailUsingGET();
  });

  it('should handle updateLoggedInUserProfileDetailsUsingPUT method call',()=>{
    const mockData:UserAccountDTO = {
      firstName: '',
      lastName: ''
    }
    service.updateLoggedInUserProfileDetailsUsingPUT(mockData);
    expect(() => service.updateLoggedInUserProfileDetailsUsingPUT(null)).toThrowError('Required parameter userAccountDTO was null or undefined when calling updateLoggedInUserProfileDetailsUsingPUT.');
  });

  it('should handle updatePasswordUsingPOST method call',()=>{
    const mockData:UserPasswordResetDto = {
      email: '',
      otp: '',
      password: ''
    }
    service.updatePasswordUsingPOST(mockData);
    expect(() => service.updatePasswordUsingPOST(null)).toThrowError('Required parameter uResetDto was null or undefined when calling updatePasswordUsingPOST.');
  });

  it('should handle updateRoleUsingPUT method call',()=>{
    const mockData:UpdateRoleRequestDTO = {
      authorities: [],
      roleId: 0
    }
    service.updateRoleUsingPUT(mockData);
    expect(() => service.updateRoleUsingPUT(null)).toThrowError('Required parameter roleDetails was null or undefined when calling updateRoleUsingPUT.');
  });

  it('should handle updateTenantUsingPUT method call',()=>{
    const mockData:TenantUpdateDTO = {
      tenantId: 1
    }
    service.updateTenantUsingPUT(mockData);
    expect(() => service.updateTenantUsingPUT(null)).toThrowError('Required parameter tenantUpdateDTO was null or undefined when calling updateTenantUsingPUT.');
  });

  it('should handle userLoginUsingPOST method call',()=>{
    const mockData:LoginUserDTO = {
      login: '',
      password: ''
    }
    service.userLoginUsingPOST(mockData);
    expect(() => service.userLoginUsingPOST(null)).toThrowError('Required parameter userLogin was null or undefined when calling userLoginUsingPOST.');
  });

  it('should handle verifyOtpUsingPOST method call',()=>{
    const mockData:VerifyUserOtp = {
      email: '',
      otp: ''
    }
    service.verifyOtpUsingPOST(mockData);
    expect(() => service.verifyOtpUsingPOST(null)).toThrowError('Required parameter verifyUserOtp was null or undefined when calling verifyOtpUsingPOST.');
  });

});
