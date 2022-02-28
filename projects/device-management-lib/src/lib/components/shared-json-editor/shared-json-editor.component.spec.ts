import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedJsonEditorComponent } from './shared-json-editor.component';

describe('SharedJsonEditorComponent', () => {
  let component: SharedJsonEditorComponent;
  let fixture: ComponentFixture<SharedJsonEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SharedJsonEditorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SharedJsonEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
