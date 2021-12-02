import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListSidebarComponent } from './user-list-sidebar.component';

describe('UserListSidebarComponent', () => {
  let component: UserListSidebarComponent;
  let fixture: ComponentFixture<UserListSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserListSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
