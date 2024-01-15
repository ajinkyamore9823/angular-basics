import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackagesScreenComponent } from './packages-screen.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { FileUploadRequestResourceService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('PackagesScreenComponent', () => {
  let component: PackagesScreenComponent;
  let fixture: ComponentFixture<PackagesScreenComponent>;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackagesScreenComponent ],
      imports: [RouterTestingModule,
        MatDialogModule,
        HttpClientTestingModule,],
        providers: [FileUploadRequestResourceService,], 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });

  it('should invoke applySearch() method', () => {
    component.applySearch();
  });

  it('should navigate to /screens/dashboard-programm/join when handleCardClick is called', () => {
    const programName = 'someProgramName';
    component.handleCardClick(programName);
  });
 
});
