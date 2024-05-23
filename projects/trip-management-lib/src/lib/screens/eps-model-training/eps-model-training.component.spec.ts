import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsModelTrainingComponent } from './eps-model-training.component';
import { EpsDataService } from '../../service/eps-data.service';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';

describe('EpsModelTrainingComponent', () => {
  let component: EpsModelTrainingComponent;
  let fixture: ComponentFixture<EpsModelTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsModelTrainingComponent ],
      providers: [EpsDataService],
      imports: [HttpClientModule,MatDialogModule,RouterTestingModule,MatSnackBarModule]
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
