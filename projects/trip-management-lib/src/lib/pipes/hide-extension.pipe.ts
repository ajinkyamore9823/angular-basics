import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideExtension'
})
export class HideExtensionPipe implements PipeTransform {

  transform(item) {
    return item.substring(0, item.indexOf('.'))
  }

}
