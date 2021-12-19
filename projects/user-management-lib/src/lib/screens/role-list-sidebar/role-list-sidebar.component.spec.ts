import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleListSidebarComponent } from './role-list-sidebar.component';

describe('RoleListSidebarComponent', () => {
  let component: RoleListSidebarComponent;
  let fixture: ComponentFixture<RoleListSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoleListSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
