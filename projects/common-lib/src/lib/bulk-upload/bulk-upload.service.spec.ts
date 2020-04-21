import { TestBed } from '@angular/core/testing';

import { BulkUploadService } from './bulk-upload.service';
import { BsModalRef, BsModalService, ModalModule } from 'ngx-bootstrap/modal';

describe('BulkUploadService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [ModalModule.forRoot()],
    providers: [BsModalRef, BsModalService]
  }));

  it('should be created', () => {
    const service: BulkUploadService = TestBed.get(BulkUploadService);
    expect(service).toBeTruthy();
  });
});
