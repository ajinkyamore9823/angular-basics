import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-join-program-popup',
  templateUrl: './join-program-popup.component.html',
  styleUrls: ['./join-program-popup.component.css']
})
export class JoinProgramPopupComponent implements OnInit {

  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void {
  }

  onCancleClicked(){
    this.router.navigateByUrl('/screens/program-management/view-all-programs');

  }
  onConfirmClicked(){

  }
}
