import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AvatarsService {

  /**
   * Default colors of avatars service
   */
  public defaultColors = [
    '#2FD1E9',
    '#58D75B',
    '#FFA44B',
    '#1abc9c',
    '#3498db',
    '#f1c40f',
    '#8e44ad',
    '#e74c3c',
    '#d35400',
    '#2c3e50',
    '#7f8c8d'
  ];

  /**
   * sets Avatars value
   * @param value the name based on which avatar should be created
   * @param image ImageUrl can be set if present by url
   * @returns  the image based on inout name
   */
  avatarValue(value: string, image: string) {
    if (!image || image === null || image === undefined || image === '') {
      if (value !== null && value !== '' && value !== undefined) {
        const result = value
          .split(' ')
          .map(letter => letter.charAt(0))
          .reduce((previous, current) => previous + current);
        if (result.length > 2) {
          const resultNew = result.charAt(0) + result.charAt(result.length - 1);
          return resultNew;
        } else {
          return result;
        }
      } else {
        return 'N/A';
      }

    } else {
      return '<img style="border-radius:50%; width: 100%;" src="' + image + '">';
    }
  }

  /**
   * sets Avatars color
   * @param value name of which avatar has to be created
   * @returns  adds the color to image based on value
   */
  avatarColor(value: string) {
    if (value !== null && value !== '' && value !== undefined) {
      const asciiCodeSum = value
        .split('')
        .map(letter => letter.charCodeAt(0))
        .reduce((previous, current) => previous + current);

      return this.defaultColors[asciiCodeSum % this.defaultColors.length];
    } else {
      return this.defaultColors[0];
    }
  }

  avatarDisplay(image: string) {
    if (!image || image === null || image === undefined || image === '') {
      return 'inline-flex';
    } else {
      return 'inline-block';
    }
  }
}
