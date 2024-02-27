import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardListSidebarComponent } from './card-list-sidebar.component';

describe('CardListSidebarComponent', () => {
  let component: CardListSidebarComponent;
  let fixture: ComponentFixture<CardListSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardListSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
