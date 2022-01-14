import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericListSidebarComponent } from './generic-list-sidebar.component';

describe('GenericListSidebarComponent', () => {
  let component: GenericListSidebarComponent;
  let fixture: ComponentFixture<GenericListSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GenericListSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenericListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
