import { TestBed } from '@angular/core/testing';
import { RxStompService } from './rx-stomp.service';
import { RxStomp } from '@stomp/rx-stomp';

fdescribe('RxStompService', () => {
  let service: RxStompService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RxStompService]
    });
    service = TestBed.inject(RxStompService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should extend RxStomp', () => {
    // Check if the service is an instance of RxStomp
    expect(service instanceof RxStomp).toBeTruthy();
  });
  
});
