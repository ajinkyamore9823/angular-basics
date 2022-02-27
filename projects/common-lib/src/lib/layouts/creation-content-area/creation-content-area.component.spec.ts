import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreationContentAreaComponent } from './creation-content-area.component';

describe('CreationContentAreaComponent', () => {
  let component: CreationContentAreaComponent;
  let fixture: ComponentFixture<CreationContentAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreationContentAreaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreationContentAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
