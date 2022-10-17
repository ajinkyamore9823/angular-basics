import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigListingSidebarComponent } from './config-listing-sidebar.component';

describe('ConfigListingSidebarComponent', () => {
  let component: ConfigListingSidebarComponent;
  let fixture: ComponentFixture<ConfigListingSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigListingSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigListingSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
