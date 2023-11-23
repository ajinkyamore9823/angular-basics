import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-auth-screens-layout',
  templateUrl: './auth-screens-layout.component.html',
  styleUrls: ['./auth-screens-layout.component.scss']
})
export class AuthScreensLayoutComponent implements AfterViewInit {

  videoElement: HTMLVideoElement;

  constructor() {}

  ngAfterViewInit() {
    // TODO:
    // this.videoElement = document.getElementById('login-animation') as HTMLVideoElement;
    // this.videoElement.onloadeddata = () => {
    //   this.videoElement.muted = true;
    //   this.videoElement.play();
    // };
  }

}
