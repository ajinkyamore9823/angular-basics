import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsExploratoryAnalysisComponent } from './eps-exploratory-analysis.component';

describe('EpsExploratoryAnalysisComponent', () => {
  let component: EpsExploratoryAnalysisComponent;
  let fixture: ComponentFixture<EpsExploratoryAnalysisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsExploratoryAnalysisComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsExploratoryAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
