import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ComponentAssetTrendsResourceService } from "./componentAssetTrendsResource.service";

describe("ComponentAssetTrendsResourceService", () => {
  let service: ComponentAssetTrendsResourceService;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [ComponentAssetTrendsResourceService],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [ComponentAssetTrendsResourceService],
      imports: []
    });
    service = TestBed.inject(ComponentAssetTrendsResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
})