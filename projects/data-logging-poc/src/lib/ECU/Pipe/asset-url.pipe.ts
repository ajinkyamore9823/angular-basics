import { Pipe, PipeTransform } from '@angular/core';
import { assetUrl } from './asset-url';

@Pipe({
  name: 'assetUrlECU',
  standalone: true
})
export class AssetUrlPipeStandalone implements PipeTransform {

  transform(value: string): string {
    return assetUrl(value);
  }

}
