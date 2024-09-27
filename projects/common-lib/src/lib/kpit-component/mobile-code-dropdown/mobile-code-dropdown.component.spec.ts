import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileCodeDropdownComponent } from './mobile-code-dropdown.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { COUNTRY_LIST } from '../models/countryMasterData';

describe('MobileCodeDropdownComponent', () => {
  let component: MobileCodeDropdownComponent;
  let fixture: ComponentFixture<MobileCodeDropdownComponent>;

  let formBuilder: FormBuilder;
  let translateService: jasmine.SpyObj<TranslateService>;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, TranslateModule.forRoot()],
      declarations: [MobileCodeDropdownComponent],
      providers: [
        FormBuilder,
        TranslateService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MobileCodeDropdownComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;

    component.countryForm = formBuilder.group({
      country: [''],
      searchText: ['']
    });
    component.countryListArray = COUNTRY_LIST;
    component.countryListArrayOriginal = component.countryListArray;

    // fixture.detectChanges();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should work ngOnChanges function code', () => {
    component.userSavedCountryCode = {
      dialCode: '+91',
      countryCode: 'IN'
    };
    let changes: any = 'changes'
    component.ngOnChanges(changes);

  });

  it('should call ngOnInit', () => {
    component.ngOnInit();
  });

  it('should filter country as per text filterCountry()', () => {
    component.filterCountry('india');
    component.filterCountry('');
  });


  it('should call afterSelectingCountry', () => {
    const country = {
      name: "United States",
      dialCode: "+1",
      countryCode: "US",
      minMobileNumber: 10,
      maxMobileNumber: 10
    }
    component.afterSelectingCountry(country);
  });


  it('should call getCountryUrl', () => {
    const country = {
      name: "United States",
      dialCode: "+1",
      countryCode: "US",
      minMobileNumber: 10,
      maxMobileNumber: 10
    }
    component.countryForm = formBuilder.group({
      country: [country],
      searchText: ['US']
    });
    component.getCountryUrl();
  });

  it('should call onCountryDropdownClose()', () => {
    component.onCountryDropdownClose();
  })

});
