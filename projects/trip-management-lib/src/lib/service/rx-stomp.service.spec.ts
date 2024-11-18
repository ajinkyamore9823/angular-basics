import { TestBed } from '@angular/core/testing';
import { RxStompService } from './rx-stomp.service'; // Adjust the path as necessary
import { RxStomp } from '@stomp/rx-stomp';

describe('RxStompService', () => {
  let service: RxStompService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RxStompService],
    });
    service = TestBed.inject(RxStompService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy(); // Verify that the service is created successfully
  });

  it('should extend RxStomp', () => {
    expect(service instanceof RxStomp).toBe(true); // Check if the service is an instance of RxStomp
  });
});
