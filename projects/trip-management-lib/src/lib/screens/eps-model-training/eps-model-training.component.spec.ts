import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsModelTrainingComponent } from './eps-model-training.component';

describe('EpsModelTrainingComponent', () => {
  let component: EpsModelTrainingComponent;
  let fixture: ComponentFixture<EpsModelTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsModelTrainingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsModelTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
