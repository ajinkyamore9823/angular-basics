import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelTrainingStatusComponent } from './model-training-status.component';
import { BatteryRangeControllerService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';

describe('ModelTrainingStatusComponent', () => {
  let component: ModelTrainingStatusComponent;
  let fixture: ComponentFixture<ModelTrainingStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModelTrainingStatusComponent ],
      providers: [BatteryRangeControllerService],
      imports: [HttpClientModule], 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelTrainingStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
