import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtaSoftwareTcuComponent } from './ota-software-tcu.component';

describe('OtaSoftwareTcuComponent', () => {
  let component: OtaSoftwareTcuComponent;
  let fixture: ComponentFixture<OtaSoftwareTcuComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OtaSoftwareTcuComponent]
    });
    fixture = TestBed.createComponent(OtaSoftwareTcuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
