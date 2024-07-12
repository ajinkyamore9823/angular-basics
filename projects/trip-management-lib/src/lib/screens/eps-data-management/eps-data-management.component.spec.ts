import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsDataManagementComponent } from './eps-data-management.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('EpsDataManagementComponent', () => {
  let component: EpsDataManagementComponent;
  let fixture: ComponentFixture<EpsDataManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsDataManagementComponent ],
      imports: [RouterTestingModule,MatDialogModule,HttpClientModule,TranslateModule.forRoot() ],
      providers: [ TranslateService ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsDataManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
