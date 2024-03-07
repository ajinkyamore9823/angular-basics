import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramManagementLibComponent } from './program-management-lib.component';

describe('ProgramManagementLibComponent', () => {
  let component: ProgramManagementLibComponent;
  let fixture: ComponentFixture<ProgramManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgramManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
