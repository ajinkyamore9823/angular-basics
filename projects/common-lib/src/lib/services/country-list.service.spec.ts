import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CountryListService } from './country-list.service';

describe('CountryListService', () => {
  let service: CountryListService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CountryListService]
    });

    service = TestBed.inject(CountryListService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should retrieve country list from API', () => {
    const mockResponse = [
      { name: 'Country 1', code: 'C1' },
      { name: 'Country 2', code: 'C2' },
      // Add more mock data as needed
    ];

    service.getCountryList().subscribe((countries) => {
      expect(countries).toEqual(mockResponse);
    });

    const request = httpMock.expectOne('assets/data/countries.json');
    expect(request.request.method).toBe('GET');
    request.flush(mockResponse);
  });
});
