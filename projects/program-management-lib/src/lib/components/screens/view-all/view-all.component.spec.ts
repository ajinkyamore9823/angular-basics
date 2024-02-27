import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { ViewAllComponent } from './view-all.component';
import { GetProgramDTO, ProgramDataResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('ViewAllComponent', () => {
  let component: ViewAllComponent;
  let fixture: ComponentFixture<ViewAllComponent>;
  let router: Router;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewAllComponent ],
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
    fixture = TestBed.createComponent(ViewAllComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('should navigate to "/screens/dashboard-programm/join" when handleCardClick is called', fakeAsync(() => {
  //   const programName = 'Test Program'; // replace with an actual program name
  
  //   // Call the method
  //   // component.handleCardClick(programName);
  
  //   // Use tick to simulate the passage of time
  //   tick();
  
  //   // Get the current navigation
  //   const navigation = router.getCurrentNavigation();
  
  //   // Convert the UrlTree to a string
  //   const urlAsString = navigation.finalUrl.toString();
  
  //   // Expect the navigation to be to the correct route
  //   expect(navigation.extras.state.programName).toBe(programName);
  //   expect(urlAsString).toBe('/screens/dashboard-programm/join');
  // }));
  
  // it('should reset programs to originalPrograms when searchQuery is empty', () => {
  //   // Set up initial data using GetProgramDTO type
  //   const mockProgram: GetProgramDTO = {
  //     id: 1,
  //     name: 'Program 1',
  //     description: 'Description 1',
  //     createdBy: 'John Doe',
  //     createdOn: new Date(),
  //     documentationUrl: 'https://example.com/docs',
  //     email: 'john@example.com',
  //   };
  
  //   component.originalPrograms = [mockProgram];
  //   component.programs = [mockProgram];
  //   component.searchQuery = '';
  
  //   // Call applySearch
  //   component.applySearch();
  
  //   // Expect programs to be reset to originalPrograms
  //   expect(component.programs).toEqual(component.originalPrograms);
  // });

  // it('should filter programs based on searchQuery', () => {
  //   // Set up initial data using GetProgramDTO type
  //   const mockProgram: GetProgramDTO = {
  //     id: 1,
  //     name: 'Program 1',
  //     description: 'Description 1',
  //     createdBy: 'John Doe',
  //     createdOn: new Date(),
  //     documentationUrl: 'https://example.com/docs',
  //     email: 'john@example.com',
  //   };
  
  //   component.originalPrograms = [mockProgram];
  //   component.programs = [mockProgram];
  //   component.searchQuery = 'Program 1'; // searching for Program 1
  
  //   // Call applySearch
  //   component.applySearch();
  
  //   // Expect programs to be filtered based on searchQuery
  //   expect(component.programs).toEqual([mockProgram]);
  // });
});
