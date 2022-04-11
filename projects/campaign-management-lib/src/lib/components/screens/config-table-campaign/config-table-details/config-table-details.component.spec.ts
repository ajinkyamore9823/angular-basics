import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigTableDetailsComponent } from './config-table-details.component';

describe('ConfigTableDetailsComponent', () => {
  let component: ConfigTableDetailsComponent;
  let fixture: ComponentFixture<ConfigTableDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigTableDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigTableDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
