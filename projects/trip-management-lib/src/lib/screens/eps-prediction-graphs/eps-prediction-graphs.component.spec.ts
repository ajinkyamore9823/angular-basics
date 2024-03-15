import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsPredictionGraphsComponent } from './eps-prediction-graphs.component';

describe('EpsPredictionGraphsComponent', () => {
  let component: EpsPredictionGraphsComponent;
  let fixture: ComponentFixture<EpsPredictionGraphsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsPredictionGraphsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsPredictionGraphsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
