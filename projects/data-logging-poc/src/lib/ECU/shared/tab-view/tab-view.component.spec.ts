import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabViewComponent } from './tab-view.component';
import { By } from '@angular/platform-browser';
import { ConfigDataService } from '../../services/config-data.service';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { EventEmitter } from '@angular/core';

describe('TabViewComponent', () => {
  let component: TabViewComponent;
  let fixture: ComponentFixture<TabViewComponent>;
  let configDataServiceMock: any;
  let translateServiceMock: any;
  beforeEach(async () => {
    translateServiceMock = {
      get: jest.fn().mockReturnValue(of('Translated value')),
      currentLang: 'de',
      onLangChange: new EventEmitter(),
      onTranslationChange: new EventEmitter(),
      onDefaultLangChange: new EventEmitter(),
    };
    await TestBed.configureTestingModule({
      imports: [TabViewComponent],
      providers: [
        { provide: ConfigDataService, useValue: configDataServiceMock },
        { provide: TranslateService, useValue: translateServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TabViewComponent);
    component = fixture.componentInstance;

    configDataServiceMock = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            assets_icon: {
              refresh: 'refresh-icon.png',
              save: 'save-icon.png',
              close: 'close-icon.png',
            },
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };

    component.tabs = [
      { title: 'Tab 1', index: '0' },
      { title: 'Tab 2', index: '1' },
    ];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should select tab on click', () => {
    const secondTabElement = fixture.debugElement.queryAll(By.css('.tab'))[1]
      .nativeElement;
    secondTabElement.click();
    fixture.detectChanges();

    expect(component.selectedTab).toEqual(component.tabs[1]);
  });
});
