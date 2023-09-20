import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BinaryScreenComponent } from './binary-screen.component';

describe('BinaryScreenComponent', () => {
  let component: BinaryScreenComponent;
  let fixture: ComponentFixture<BinaryScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BinaryScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BinaryScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
