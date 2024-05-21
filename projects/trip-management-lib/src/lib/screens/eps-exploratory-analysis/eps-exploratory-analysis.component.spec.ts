import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsExploratoryAnalysisComponent } from './eps-exploratory-analysis.component';
import { HttpClientModule } from '@angular/common/http';

describe('EpsExploratoryAnalysisComponent', () => {
  let component: EpsExploratoryAnalysisComponent;
  let fixture: ComponentFixture<EpsExploratoryAnalysisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsExploratoryAnalysisComponent ],
      imports: [HttpClientModule]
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
