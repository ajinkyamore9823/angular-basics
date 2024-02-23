import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMyProgramsComponent } from './view-my-programs.component';

describe('ViewMyProgramsComponent', () => {
  let component: ViewMyProgramsComponent;
  let fixture: ComponentFixture<ViewMyProgramsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewMyProgramsComponent ]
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
