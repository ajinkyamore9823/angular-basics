import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { BreadcrumbComponent } from './breadcrumb.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('BreadcrumbComponent', () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;
  const mockRouter = {
    navigate: jasmine.createSpy('navigate'),
    navigated: true,
    events: of([{} as NavigationEnd])
  };

  it('should create', () => {
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should create with outlet other than primary', () => {
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary1',
                  children: [],
                  snapshot: { url: [], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }, {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should create with userRole FLEET_MANAGER', () => {
    spyOn(localStorage, 'getItem').and.returnValue('FLEET_MANAGER');
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });


  it('should reate with userRole DRIVER', () => {
    spyOn(localStorage, 'getItem').and.returnValue('DRIVER');
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should create with userRole ACCOUNT_MANAGER', () => {
    spyOn(localStorage, 'getItem').and.returnValue('ACCOUNT_MANAGER');
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should create with userRole SYSTEM_ADMIN', () => {
    spyOn(localStorage, 'getItem').and.returnValue('SYSTEM_ADMIN');
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should create with userRole DATA_SCIENTIST', () => {
    spyOn(localStorage, 'getItem').and.returnValue('DATA_SCIENTIST');
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should create with no userRole', () => {
    TestBed.configureTestingModule({
      declarations: [ BreadcrumbComponent ],
      imports: [RouterTestingModule,TranslateModule.forRoot()],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            root: {
              children: [
                {
                  path: '', component: BreadcrumbComponent, outlet: 'primary',
                  children: [],
                  snapshot: { url: [{ path: 's'}], data: { subTitle: 'subtitle', breadcrumb : 'User Management'}}
                }]
            }
          }
        }
      ]
    })
    .compileComponents();
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });
});
