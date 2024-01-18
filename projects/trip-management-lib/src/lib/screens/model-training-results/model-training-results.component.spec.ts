import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelTrainingResultsComponent } from './model-training-results.component';

describe('ModelTrainingResultsComponent', () => {
  let component: ModelTrainingResultsComponent;
  let fixture: ComponentFixture<ModelTrainingResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModelTrainingResultsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelTrainingResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
