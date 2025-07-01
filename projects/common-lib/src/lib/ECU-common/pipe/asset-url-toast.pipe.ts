import { Pipe, PipeTransform } from '@angular/core';
import { assetUrl } from './asset-url';

@Pipe({
  name: 'assetUrlECUToast',
  standalone: true
})
export class AssetUrlPipeStandaloneForToast implements PipeTransform {

  transform(value: string): string {
    return assetUrl(value);
  }

}
