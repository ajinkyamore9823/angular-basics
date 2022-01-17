import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WritebackCommandListComponent } from './writeback-command-list.component';

describe('WritebackCommandListComponent', () => {
  let component: WritebackCommandListComponent;
  let fixture: ComponentFixture<WritebackCommandListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WritebackCommandListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WritebackCommandListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
