import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { FaultsDetailsComponent } from './faults-details.component';
import { DriverScoreControllerService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('FaultsDetailsComponent', () => {
  let component: FaultsDetailsComponent;
  let fixture: ComponentFixture<FaultsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FaultsDetailsComponent ],
      providers: [DriverScoreControllerService],
      imports: [ HttpClientTestingModule ,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ], 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FaultsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
