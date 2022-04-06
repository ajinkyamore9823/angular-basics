import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigTableViewComponent } from './config-table-view.component';

describe('ConfigTableViewComponent', () => {
  let component: ConfigTableViewComponent;
  let fixture: ComponentFixture<ConfigTableViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigTableViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigTableViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
