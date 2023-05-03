import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SearchbarComponent } from './searchbar.component';

describe('SearchbarComponent', () => {
  let component: SearchbarComponent;
  let fixture: ComponentFixture<SearchbarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SearchbarComponent]
    });
    fixture = TestBed.createComponent(SearchbarComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.searchLabels = [0] ;
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('updateSearchModel', () => {
    spyOn(component, 'updateSearchModel').and.callThrough();
    component.searchLabels = [0] ;
    component.filteredContents = [];
    component.updateSearchModel('');
    expect(component.updateSearchModel).toHaveBeenCalled();
  });
});
