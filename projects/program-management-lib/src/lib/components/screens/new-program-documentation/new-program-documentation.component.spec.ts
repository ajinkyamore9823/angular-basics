import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewProgramDocumentationComponent } from './new-program-documentation.component';

describe('NewProgramDocumentationComponent', () => {
  let component: NewProgramDocumentationComponent;
  let fixture: ComponentFixture<NewProgramDocumentationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewProgramDocumentationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewProgramDocumentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
