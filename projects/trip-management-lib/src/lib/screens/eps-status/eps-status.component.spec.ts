import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsStatusComponent } from './eps-status.component';

describe('EpsStatusComponent', () => {
  let component: EpsStatusComponent;
  let fixture: ComponentFixture<EpsStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
