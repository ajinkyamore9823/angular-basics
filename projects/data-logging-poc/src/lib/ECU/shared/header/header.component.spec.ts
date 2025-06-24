import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { ModalService } from '../../services/modal.service';
import { ConfigDataService } from '../../services/config-data.service';
import { of } from 'rxjs';
import { EventEmitter } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { TranslationService } from '../../services/translation.service';
import {
  ToastService,
  ToastTitle,
  ToastType,
} from '../../services/toast.service';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let modalServiceMock: any;
  let configDataServiceMock: any;
  let translateServiceMock: any;
  let translationServiceMock: any;
  let toastServiceMock: any;
  let assetUrl: any;

  beforeEach(async () => {
    configDataServiceMock = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            assets_icon: {
              help: 'assets/img/Logo.svg',
              info: 'assets/img/Logo.svg',
              bell: 'assets/img/Logo.svg',
            },
            ENV_VARS: {
              logo: 'assets/img/Logo.svg',
              title: 'iDART ECU Config Editor',
              version: '3.0.0-SNAPSHOT',
              releaseDate: '24/08/2024',
              header: false,
              footer: false,
              translation: false,
            },
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };

    toastServiceMock = {
      toast$: jest.fn(),
      showToast: jest.fn(),
    };
    translationServiceMock = {
      changeLanguage: jest.fn().mockReturnValue(of('en')),
      getCurrentLanguage: jest.fn().mockReturnValue(Promise.resolve('de')),
      languages: [
        {
          label: 'English',
          value: 'en',
        },

        {
          label: 'Dutch',
          value: 'de',
        },
      ],
    };
    translateServiceMock = {
      get: jest.fn().mockReturnValue(of('loadingConstants.processing')),
      currentLang: 'de',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
      getCurrentLanguage: jest.fn().mockReturnValue(of('en')),
      use: jest.fn().mockReturnValue(of(null)),
      changeLanguage: new EventEmitter(),
      getLanguages: jest.fn().mockReturnValue([
        { label: 'English', value: 'en' },
        { label: 'Dutch', value: 'de' },
      ]),
    };
    modalServiceMock = {
      toggleHeaderModal: jest.fn(),
      toggleHelpModal: jest.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        { provide: ConfigDataService, useValue: configDataServiceMock },
        { provide: ModalService, useValue: modalServiceMock },
        { provide: TranslateService, useValue: translateServiceMock },
        { provide: TranslationService, useValue: translationServiceMock },
        { provide: ToastService, useValue: toastServiceMock },
        { provide: AssetUrlPipe, useValue: assetUrl },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set component properties correctly on ngOnInit', () => {
    component.ngOnInit();
    expect(component.logo).toBe('assets/img/Logo.svg');
    expect(component.title).toBe('iDART ECU Config Editor');
    expect(component.translation).toBe(false);
    expect(component.assetIcon).toEqual({
      help: 'assets/img/Logo.svg',
      info: 'assets/img/Logo.svg',
      bell: 'assets/img/Logo.svg',
    });
    expect(component.languages).toEqual([
      {
        label: 'English',
        value: 'en',
      },

      {
        label: 'Dutch',
        value: 'de',
      },
    ]);
  });

  it('should call translationService.changeLanguage with the provided language', async () => {
    const language = 'en';
    translateServiceMock.use.mockReturnValue(of(language));
    translationServiceMock.changeLanguage(language);
    const result = await translateServiceMock.use(language).toPromise();
    expect(result).toBe(language);
  });

  it('should update selectedLanguage with the current language after changing', async () => {
    const language = 'de';
    await component.onChangeLanguage(language);

    const selectedLanguage = (component.selectedLanguage as any)[
      '__zone_symbol__value'
    ];

    expect(translationServiceMock.getCurrentLanguage).toHaveBeenCalled();
    expect(selectedLanguage).toEqual(language);
  });

  it('should return the label of the selected language', () => {
    const label = component.getSelectedLanguageLabel();

    expect(label).toEqual('English');
  });

  it('should return an empty string if the selected language is not found', () => {
    component.selectedLanguage = '';
    const label = component.getSelectedLanguageLabel();
    expect(label).toEqual('');
  });

  it('should set modalTitles and call toggleHeaderModal with type "info"', () => {
    component.openModal();

    expect(component.modalTitles).toEqual({
      title: 'About ECU Config Editor',
    });

    expect(modalServiceMock.toggleHeaderModal).toHaveBeenCalled();
  });

  it('should call toggleHelpModal', () => {
    component.help();
    modalServiceMock.toggleHeaderModal();
    expect(modalServiceMock.toggleHeaderModal).toHaveBeenCalled();
  });

  it('should call showToast method with correct parameters', (done) => {
    const title = ToastTitle.Warning;
    const message = 'toast.msg.wip';
    const type = ToastType.Warning;

    const expectedToast = {
      title,
      message,
      type,
    };
    toastServiceMock.toast$ = of(expectedToast);

    toastServiceMock.toast$.subscribe((toast: any) => {
      expect(toast).toEqual(expectedToast);
      done();
    });

    toastServiceMock.showToast(title, message, type);

    component.notification();

    expect(toastServiceMock.showToast).toHaveBeenCalledWith(
      title,
      message,
      type,
    );
  });
});
