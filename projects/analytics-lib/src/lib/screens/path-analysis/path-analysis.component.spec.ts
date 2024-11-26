import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PathAnalysisComponent } from './path-analysis.component';

describe('PathAnalysisComponent', () => {
  let component: PathAnalysisComponent;
  let fixture: ComponentFixture<PathAnalysisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PathAnalysisComponent]
    });
    fixture = TestBed.createComponent(PathAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
