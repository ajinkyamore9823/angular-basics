import { Injectable } from '@angular/core';
import { BlobServiceClient } from '@azure/storage-blob';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AzureStorageService {
  private blobServiceClient: BlobServiceClient;
  private containerName: string;
  private folderName: string = 'dbcFiles';
  private accountName = environment['blobAccount'];
  private blobServiceUrl = `https://${this.accountName}`;

  constructor() {
    this.containerName = environment['containerName'];
  }

  uploadFile(token: string, file: File): Promise<any> {
    this.blobServiceClient = new BlobServiceClient(
      `${this.blobServiceUrl}?${token}`,
    );
    const containerClient = this.blobServiceClient.getContainerClient(
      this.containerName,
    );
    const blockBlobClient = containerClient.getBlockBlobClient(
      `${this.folderName}/${file.name}`,
    );
    const uploadOptions = {
      blobHTTPHeaders: {
        blobContentType: file.type,
        concurrency: 10,
        blockSize: 1 * 1024 * 1024,
        maxSingleShotSize: 1 * 1024 * 1024,
      },
    };

    return blockBlobClient.uploadData(file, uploadOptions);
  }
}
