import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EpsDataService } from './eps-data.service';

describe('EpsDataService', () => {
  let service: EpsDataService;
  let httpMock: HttpTestingController;
  const apiUrl = 'https://ap-eps-kamp-demo-centin.azurewebsites.net';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EpsDataService]
    });
    service = TestBed.inject(EpsDataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllVehicles', () => {
    it('should return an Observable<string[]>', () => {
      const dummyVehicles = ['Vehicle1', 'Vehicle2'];

      service.getAllVehicles().subscribe(vehicles => {
        expect(vehicles.length).toBe(2);
        expect(vehicles).toEqual(dummyVehicles);
      });

      const req = httpMock.expectOne(`${apiUrl}/get_vehicle_id`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyVehicles);
    });
  });

  describe('getTrainDatesForEDA', () => {
    it('should return an Observable<any>', () => {
      const vehicleId = '123';
      const dummyResponse = { date1: '2024-01-01', date2: '2024-01-02' };

      service.getTrainDatesForEDA(vehicleId).subscribe(response => {
        expect(response).toEqual(dummyResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}/eda_list`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ vehicle_id: vehicleId });
      req.flush(dummyResponse);
    });
  });

  describe('getTestDatesForPrediction', () => {
    it('should return an Observable<any>', () => {
      const vehicleId = '123';
      const dummyResponse = { date1: '2024-01-01', date2: '2024-01-02' };

      service.getTestDatesForPrediction(vehicleId).subscribe(response => {
        expect(response).toEqual(dummyResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}/test_list`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ vehicle_id: vehicleId });
      req.flush(dummyResponse);
    });
  });

  describe('getEDAGraphsResult', () => {
    it('should return an Observable<any>', () => {
      const selectedDate = '2024-01-01';
      const plotName = 'plot1';
      const dummyResult = { result: 'data' };

      service.getEDAGraphsResult(selectedDate, plotName).subscribe(result => {
        expect(result).toEqual(dummyResult);
      });

      const req = httpMock.expectOne(`${apiUrl}/get_result`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ json_path: `./output/eda/${selectedDate}/${plotName}.json` });
      req.flush(dummyResult);
    });
  });

  describe('getPredictionGraphsResult', () => {
    it('should return an Observable<any>', () => {
      const selectedDate = '2024-01-01';
      const plotName = 'plot1';
      const dummyResult = { result: 'data' };

      service.getPredictionGraphsResult(selectedDate, plotName).subscribe(result => {
        expect(result).toEqual(dummyResult);
      });

      const req = httpMock.expectOne(`${apiUrl}/get_result`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ json_path: `./output/test/${selectedDate}/${plotName}.json` });
      req.flush(dummyResult);
    });
  });

  describe('uploadFiles', () => {
    it('should upload files and return an Observable<any>', () => {
      const files = [new File([''], 'file1.txt')];
      const vehicleId = '123';
      const title = 'Test Title';
      const dummyResponse = { success: true };

      service.uploadFiles(files, vehicleId, title).subscribe(response => {
        expect(response).toEqual(dummyResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}/upload`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body instanceof FormData).toBeTruthy();
      req.flush(dummyResponse);
    });
  });

  describe('getAllFileDetails', () => {
    it('should return an Observable<string[]>', () => {
      const vehicleId = '123';
      const dummyFiles = ['file1.txt', 'file2.txt'];

      service.getAllFileDetails(vehicleId).subscribe(files => {
        expect(files).toEqual(dummyFiles);
      });

      const req = httpMock.expectOne(`${apiUrl}/get_file`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ vehicle_id: vehicleId });
      req.flush(dummyFiles);
    });
  });

  describe('submitModelTrainingData', () => {
    it('should submit model training data and return an Observable<any>', () => {
      const vehicleId = '123';
      const trainFiles = ['train1.txt'];
      const testFiles = ['test1.txt'];
      const dummyResponse = { success: true };

      service.submitModelTrainingData(vehicleId, trainFiles, testFiles).subscribe(response => {
        expect(response).toEqual(dummyResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}/model_initiated`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual({ vehicle_id: vehicleId, train_files: trainFiles, test_files: testFiles });
      req.flush(dummyResponse);
    });
  });

  describe('getEpsStatusData', () => {
    it('should return an Observable<any>', () => {
      const vehicleId = '123';
      const dummyStatus = { status: 'active' };

      service.getEpsStatusData(vehicleId).subscribe(status => {
        expect(status).toEqual(dummyStatus);
      });

      const req = httpMock.expectOne(`${apiUrl}/status`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ vehicle_id: vehicleId });
      req.flush(dummyStatus);
    });
  });

  describe('deleteVehicleUsingDELETE', () => {
    it('should delete a vehicle and return an Observable<any>', () => {
      const vehicleId = '123';
      const dummyResponse = { success: true };

      service.deleteVehicleUsingDELETE(vehicleId).subscribe(response => {
        expect(response).toEqual(dummyResponse);
      });

      const req = httpMock.expectOne(`${apiUrl}/delete_vehicle?vehicle_id=${vehicleId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(dummyResponse);
    });
  });  

  it('should update the title and return the response', () => {
    const oldTitle = 'Old Title';
    const newTitle = 'New Title';
    const expectedResponse = { success: true };

    service.updateTitle(oldTitle, newTitle).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    // Accessing the private property apiUrl using type assertion
    const apiUrl = (service as any).apiUrl;

    const req = httpMock.expectOne(`${apiUrl}/edit_title`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.headers.get('Content-Type')).toBe('application/json');
    expect(req.request.body).toEqual(JSON.stringify({
      old_title: oldTitle,
      new_title: newTitle,
    }));

    // Respond with mock data
    req.flush(expectedResponse);
  });
});
