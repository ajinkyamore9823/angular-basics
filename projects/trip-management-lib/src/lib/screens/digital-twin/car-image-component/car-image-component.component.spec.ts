import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarImageComponentComponent } from './car-image-component.component';

describe('CarImageComponentComponent', () => {
  let component: CarImageComponentComponent;
  let fixture: ComponentFixture<CarImageComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CarImageComponentComponent]
    });
    fixture = TestBed.createComponent(CarImageComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
