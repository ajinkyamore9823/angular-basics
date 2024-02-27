import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMyProgramsComponent } from './view-my-programs.component';
import { Router } from '@angular/router';
import { ProgramDataResourceService } from 'api-lib';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('ViewMyProgramsComponent', () => {
  let component: ViewMyProgramsComponent;
  let fixture: ComponentFixture<ViewMyProgramsComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewMyProgramsComponent ],
      providers: [
        // Provide a mock or stub for ProgramDataResourceService
        { provide: ProgramDataResourceService, useValue: {} },
        { provide: Router, useValue: {} }
      ],
      imports: [RouterTestingModule,MatDialogModule,BrowserAnimationsModule], // Import RouterTestingModule for testing

    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewMyProgramsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
