import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelTrainingStatusComponent } from './model-training-status.component';

describe('ModelTrainingStatusComponent', () => {
  let component: ModelTrainingStatusComponent;
  let fixture: ComponentFixture<ModelTrainingStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModelTrainingStatusComponent ]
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
