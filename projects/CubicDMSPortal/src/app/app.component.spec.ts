import { TestBed, async } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TranslateModule, TranslateLoader, TranslateService } from '@ngx-translate/core';
//import { translatePartialLoader } from './app.module';
import { RouterEventsService } from 'common-lib';
import { NgxPermissionsModule, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore } from 'ngx-permissions';

describe('AppComponent', () => {

  let translate: TranslateService;
  let http: HttpTestingController;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        NgxPermissionsModule.forRoot(),
        // TranslateModule.forRoot({
        //   loader: {
        //     provide: TranslateLoader,
        //     useFactory: translatePartialLoader,
        //     deps: [HttpClient]
        //   }
        // })
      ],
      providers: [TranslateService, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore, RouterEventsService],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
    //translate = TestBed.get(TranslateService);
    http = TestBed.get(HttpTestingController);
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'BaseProject'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('BaseProject');
  });
});
