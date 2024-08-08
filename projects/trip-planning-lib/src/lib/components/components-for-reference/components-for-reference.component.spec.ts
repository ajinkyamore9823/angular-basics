import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentsForReferenceComponent } from './components-for-reference.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ErrorHandlingService } from 'common-lib';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core'; // Add this import

describe('ComponentsForReferenceComponent', () => {
  let component: ComponentsForReferenceComponent;
  let fixture: ComponentFixture<ComponentsForReferenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComponentsForReferenceComponent ],
      imports: [
        ReactiveFormsModule,
        MatStepperModule,
        MatSnackBarModule,
        MatTableModule,
        BrowserAnimationsModule
      ],
      providers: [
        ErrorHandlingService,
        {
          provide: STEPPER_GLOBAL_OPTIONS,
          useValue: { displayDefaultIndicatorType: false }
        },
        MatSnackBar,
        {
          provide: Router,
          useValue: {
            navigate: jasmine.createSpy('navigate')
          }
        },
        {
          provide: TranslateService,
          useValue: {
            instant: jasmine.createSpy('instant')
          }
        } // Add this provider
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ComponentsForReferenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});