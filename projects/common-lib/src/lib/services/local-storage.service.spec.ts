import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LocalStorageService } from './local-storage.service';

describe('LocalStorageService', () => {
  let service: LocalStorageService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LocalStorageService]
    });

    service = TestBed.inject(LocalStorageService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    // Check if the service instance is created successfully
    expect(service).toBeTruthy();
  });


  it('should get an item from local storage', () => {
    const itemName = 'testItem';
    const itemValue = 'testValue';

    // Set an item in local storage for testing
    localStorage.setItem(itemName, itemValue);

    // Call the getItem method to retrieve the item from local storage
    const result = service.getItem(itemName);

    // Verify that the retrieved value is the same as the one set
    expect(result).toEqual(itemValue);
  });

  it('should set an item in local storage', () => {
    const itemName = 'testItem';
    const itemValue = 'testValue';

    // Call the setItem method to store an item in local storage
    service.setItem(itemName, itemValue);

    // Retrieve the stored item from local storage
    const storedItem = localStorage.getItem(itemName);

    // Verify that the retrieved value is the same as the one we set
    expect(storedItem).toEqual(itemValue);
  });

  it('should remove an item from local storage', () => {
    const itemName = 'testItem';
    const itemValue = 'testValue';

    // Set an item in local storage for testing
    localStorage.setItem(itemName, itemValue);

    // Call the removeItem method to remove the item from local storage
    service.removeItem(itemName);

    // Verify that the item is no longer in local storage
    const storedItem = localStorage.getItem(itemName);
    expect(storedItem).toBeNull();
  });

  it('should clear all items from local storage', () => {
    // Call the clearStorage method to remove all items from local storage
    service.clearStorage();

    // Verify that local storage is empty after clearing
    expect(localStorage.length).toBe(0);
  });
 
});
