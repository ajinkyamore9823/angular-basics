import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';
import { ConfigDataService } from '../../services/config-data.service';
import { RestService } from '../../services/rest.service';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  let configDataServiceMock: any;
  let restServiceMock: any;
  let mockComponent: any;

  beforeEach(async () => {
    configDataServiceMock = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            ENV_VARS: {
              version: '3.0.0-SNAPSHOT',
            },
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [
        { provide: ConfigDataService, useValue: configDataServiceMock },
        { provide: RestService, useValue: restServiceMock },
        { provide: FooterComponent, useValue: mockComponent },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set envData from shared data service', () => {
    const mockData = { version: '3.0.0-SNAPSHOT' };
    expect(component.envData).toEqual(mockData);
  });
});
