import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripsDetailsScreenComponent } from './trips-details-screen.component';
import { DriverScoreControllerService } from 'api-lib';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

class MockDriverScoreControllerService {}

describe('TripsDetailsScreenComponent', () => {
  let component: TripsDetailsScreenComponent;
  let fixture: ComponentFixture<TripsDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripsDetailsScreenComponent ],
      providers: [
        { provide: DriverScoreControllerService, useClass: MockDriverScoreControllerService } // Provide the mock service here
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
    fixture = TestBed.createComponent(TripsDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
