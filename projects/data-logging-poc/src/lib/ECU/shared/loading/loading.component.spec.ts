import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadingComponent } from './loading.component';
import { ConfigDataService } from '../../services/config-data.service';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { EventEmitter } from '@angular/core';

describe('LoadingComponent', () => {
  let component: LoadingComponent;
  let fixture: ComponentFixture<LoadingComponent>;
  let configDataServiceMock: any;
  let translateServiceMock: any;

  beforeEach(async () => {
    configDataServiceMock = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            assets_icon: {
              loading: 'assets/img/loading.svg',
            },
            loadingConstants: {
              processing: 'Processing...',
            },
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };
    translateServiceMock = {
      get: jest.fn().mockReturnValue(of('loadingConstants.processing')),
      currentLang: 'de',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
    };
    await TestBed.configureTestingModule({
      imports: [LoadingComponent],
      providers: [
        { provide: ConfigDataService, useValue: configDataServiceMock },
        { provide: TranslateService, useValue: translateServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display loading image and text', () => {
    const loadingElement: HTMLElement = fixture.nativeElement;
    const imgElement = loadingElement.querySelector('img');
    const labelElement = loadingElement.querySelector('label');

    expect(imgElement).toBeTruthy();
    expect(imgElement?.getAttribute('src')).toContain(
      component.assetIcon.loading
    );

    expect(labelElement).toBeTruthy();
    expect(labelElement?.textContent).toContain('loadingConstants.processing');
  });

  it('should initialize loading constants and asset icon from config data service', () => {
    expect(component.loadingConstants).toEqual({ processing: 'Processing...' });
    expect(component.assetIcon).toEqual({ loading: 'assets/img/loading.svg' });
  });

  it('should set assetIcon and loadingConstants from ConfigDataService', () => {
    expect(component.ngOnInit());

    jest.spyOn(component, 'getConfig');
    component.getConfig();
    expect(component.getConfig).toHaveBeenCalled();
  });

  it('should set loadingConstants and assetIcon on ngOnInit', () => {
    const loadingConstantsMock = { processing: 'Processing...' };
    const assetsIconMock = { loading: 'assets/img/loading.svg' };

    component.ngOnInit();

    expect(component.loadingConstants).toEqual(loadingConstantsMock);
    expect(component.assetIcon).toEqual(assetsIconMock);
  });
});
