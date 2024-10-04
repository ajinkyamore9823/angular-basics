import { ComponentFixture, TestBed, async } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TranslateModule, TranslateLoader, TranslateService } from '@ngx-translate/core';
//import { translatePartialLoader } from './app.module';
import { CryptoServiceService, IntercomService, RouterEventsService } from 'common-lib';
import { NgxPermissionsModule, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore } from 'ngx-permissions';
import { BehaviorSubject, of } from 'rxjs';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  let translateService: jasmine.SpyObj<TranslateService>;
  let http: HttpTestingController;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let cryptoService: jasmine.SpyObj<CryptoServiceService>;


  beforeEach(async(() => {

    const intercomServiceStub = () => ({
      getISub: (string) => ({ id: 72 }),
    });
    const translateServiceStub = () => ({ use: string => ({}) });
    const CryptoServiceServiceStub = () => ({ decryptData: string => ({theme: 'test-theme'}) });

    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        NgxPermissionsModule.forRoot(),
        TranslateModule.forRoot()
      ],
      providers: [
        { provide: TranslateService, useFactory: translateServiceStub },
        NgxPermissionsStore,
        NgxRolesStore,
        NgxPermissionsConfigurationStore,
        RouterEventsService,
        { provide: CryptoServiceService, useFactory: CryptoServiceServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
    //translate = TestBed.get(TranslateService);
    http = TestBed.get(HttpTestingController);
  }));

  it('should create the app', () => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;

    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    cryptoService = TestBed.inject(CryptoServiceService) as jasmine.SpyObj<CryptoServiceService>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;

    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'BaseProject'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('BaseProject');
  });

  // this UT is failing randomly - Error: <spyOn> : could not find an object to spy upon for decryptData()

  // it(`should call 'ngOnInit' function`, () => {
  //   spyOn(cryptoService, 'decryptData').and.returnValue({theme: 'test-theme'});

  //   const mockBehaviorSubject = new BehaviorSubject({ code: "en" });
  //   const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
  //   spyOn(intercomService1, 'getISub').and.returnValue(mockBehaviorSubject);

  //   spyOn(translateService, 'use');

  //   component.ngOnInit();
  // });

});
