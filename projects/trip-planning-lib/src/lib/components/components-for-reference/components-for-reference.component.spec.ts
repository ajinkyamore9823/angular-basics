import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentsForReferenceComponent } from './components-for-reference.component';

describe('ComponentsForReferenceComponent', () => {
  let component: ComponentsForReferenceComponent;
  let fixture: ComponentFixture<ComponentsForReferenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComponentsForReferenceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ComponentsForReferenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
