import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteRouteConfirmationComponent } from './delete-route-confirmation.component';

describe('DeleteRouteConfirmationComponent', () => {
  let component: DeleteRouteConfirmationComponent;
  let fixture: ComponentFixture<DeleteRouteConfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteRouteConfirmationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteRouteConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
