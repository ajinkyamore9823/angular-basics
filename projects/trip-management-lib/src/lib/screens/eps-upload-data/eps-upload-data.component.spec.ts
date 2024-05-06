import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsUploadDataComponent } from './eps-upload-data.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

class MockRouter {}

describe('EpsUploadDataComponent', () => {
  let component: EpsUploadDataComponent;
  let fixture: ComponentFixture<EpsUploadDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsUploadDataComponent ],
      imports: [RouterTestingModule,MatDialogModule,HttpClientModule,ReactiveFormsModule],
      providers: [
        MatSnackBar 
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsUploadDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
