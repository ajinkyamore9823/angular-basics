import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehiclesUsedScreenComponent } from './vehicles-used-screen.component';
import { DriverScoreControllerService } from 'api-lib';
import { of } from 'rxjs';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

class MockDriverScoreControllerService {
  getAllVehiclesByDriverIdUsingGET(driverId: number) {
    return of();
  }
}

describe('VehiclesUsedScreenComponent', () => {
  let component: VehiclesUsedScreenComponent;
  let fixture: ComponentFixture<VehiclesUsedScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehiclesUsedScreenComponent ],
      providers: [
        { provide: DriverScoreControllerService, useClass: MockDriverScoreControllerService }
      ],
      imports: [
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ]    
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehiclesUsedScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
