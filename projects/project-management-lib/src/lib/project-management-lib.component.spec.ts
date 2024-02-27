import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectManagementLibComponent } from './project-management-lib.component';

describe('ProjectManagementLibComponent', () => {
  let component: ProjectManagementLibComponent;
  let fixture: ComponentFixture<ProjectManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
