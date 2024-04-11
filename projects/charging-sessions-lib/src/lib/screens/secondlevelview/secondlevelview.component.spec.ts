import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondlevelviewComponent } from './secondlevelview.component';

describe('SecondlevelviewComponent', () => {
  let component: SecondlevelviewComponent;
  let fixture: ComponentFixture<SecondlevelviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SecondlevelviewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SecondlevelviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
