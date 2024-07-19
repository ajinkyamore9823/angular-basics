import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsPredictionGraphsComponent } from './eps-prediction-graphs.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('EpsPredictionGraphsComponent', () => {
  let component: EpsPredictionGraphsComponent;
  let fixture: ComponentFixture<EpsPredictionGraphsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsPredictionGraphsComponent ],
      providers: [EpsDataService, TranslateService],
      imports:[HttpClientModule, TranslateModule.forRoot()]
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
