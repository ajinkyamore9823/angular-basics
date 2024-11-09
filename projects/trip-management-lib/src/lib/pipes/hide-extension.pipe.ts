import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideExtension'
})
export class HideExtensionPipe implements PipeTransform {
  transform(item: string): string {
    if (!item) {
      return item; // Handle empty string or null
    }
    
    const dotIndex = item.indexOf('.');
    return dotIndex === -1 ? item : item.substring(0, dotIndex);
  }

}
