import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';

@Component({
  selector: 'lib-default-certificate',
  templateUrl: './default-certificate.component.html',
  styleUrls: ['./default-certificate.component.scss']
})
export class DefaultCertificateComponent implements OnInit {
  RootCertificateOption=[]
  selectedCertId: number ;
  defaultCertForm:FormGroup;
  intermediateCertificateOption=[];
  selectedInterCertId:number;
  constructor(
    public errorHandlingService: ErrorHandlingService
  ) { }

  ngOnInit(): void {
    this.defaultCertForm = new FormGroup({
      defaultCertificateName: new FormControl(null, [Validators.required,Validators.minLength(3), 
      Validators.maxLength(64),Validators.pattern(/^[a-zA-Z0-9-]+$/)]),
      defaultCA:new FormControl(null,[Validators.required,Validators.minLength(3), 
      Validators.maxLength(20),Validators.pattern(/^[a-zA-Z0-9-.]+$/)])

    })
  }

  afterSelectingRootCert(event) {
    console.log("Event Object:", event);
    this.selectedInterCertId = event.id;
  
  }
  download(){
    
  }
  saveCertificate(){
    
  }
  afterSelectingIntrCert(event){

  }
}
