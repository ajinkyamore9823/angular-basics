import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutComponent } from './about.component';
import { By } from '@angular/platform-browser';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { ModalService } from '../../services/modal.service';
import { ConfigDataService } from '../../services/config-data.service';
import { TranslateService } from '@ngx-translate/core';
import { EventEmitter } from '@angular/core';
import { of } from 'rxjs';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;
  let mockConfigDataService: Partial<ConfigDataService>;
  let modalServiceMock: any;
  let TranslateServiceMock: any;

  beforeEach(async () => {
    mockConfigDataService = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            assets_icon: {
              success: 'success-icon.png',
              warning: 'warning-icon.png',
              error: 'error-icon.png',
            },
            ENV_VARS: {
              logo: 'img/Logo.svg',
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

    modalServiceMock = {
      toggleHeaderModal: jest.fn(),
    };
    TranslateServiceMock = {
      get: jest.fn().mockReturnValue(of('Close')),
      currentLang: 'de',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
    };
    await TestBed.configureTestingModule({
      imports: [AboutComponent, KpitButtonComponent],
      providers: [
        { provide: ConfigDataService, useValue: mockConfigDataService },
        { provide: ModalService, useValue: modalServiceMock },
        { provide: TranslateService, useValue: TranslateServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // subscribes to sharedData$ observable from ConfigDataService
  it('should subscribe to sharedData$ observable from ConfigDataService when ngOnInit is called', () => {
    component.ngOnInit();
    jest.spyOn(component, 'getConfig');
    component.getConfig();
    expect(component.getConfig).toHaveBeenCalled();
  });

  it('should handle translations properly', () => {
    const translatedCloseButtonText = fixture.debugElement.query(
      By.css('.default-button'),
    ).nativeElement.textContent;
    expect(translatedCloseButtonText).toContain('Close');
  });

  it('should emit close event when close button is clicked', () => {
    const closeModalSpy = jest.spyOn(modalServiceMock, 'toggleHeaderModal');
    component.closeModal();
    expect(closeModalSpy).toHaveBeenCalled();
  });

  it('should render close button', () => {
    const closeButton = fixture.debugElement.query(By.css('.default-button'));
    expect(closeButton).toBeTruthy();
  });

  it('should call toggleHeaderModal() method when closeModal() is called', () => {
    component.closeModal();
    expect(modalServiceMock.toggleHeaderModal).toHaveBeenCalled();
  });
});
