import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiIonBatteryComponent } from './li-ion-battery.component';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { BatteryRangeControllerService } from 'api-lib';

describe('LiIonBatteryComponent', () => {
  let component: LiIonBatteryComponent;
  let fixture: ComponentFixture<LiIonBatteryComponent>;

  const batteryRangeControllerServiceMock = {
    getAllDataSetsUsingGET: () => of({ content: [] }),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LiIonBatteryComponent ],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: {
              subscribe: (fn: (value: any) => void) => fn({ tab: 'yourDefaultValue' })
            }
          }
        },
        {
          provide: Router,
          useClass: class {
            navigate = jasmine.createSpy('navigate');
          }
        },
        // Provide BatteryRangeControllerService using the correct import
        { provide: BatteryRangeControllerService, useValue: batteryRangeControllerServiceMock },
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LiIonBatteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
