import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from 'common-lib';

@Component({
  selector: 'lib-intermediate-certificate',
  templateUrl: './intermediate-certificate.component.html',
  styleUrls: ['./intermediate-certificate.component.scss']
})
export class IntermediateCertificateComponent implements OnInit {
  mainContentOptions = {
    tabs: ['Intermediate Certificate']
  };
  activeSlide = 'Intermediate Certificate';
  certificateOption = [

  ];
  selectedCertId: number ;
  contentOptions = {
    
    tab: ['Intermediate Certificate'],
  };
  intermediateCertForm:FormGroup;
  constructor(private formBuilder: FormBuilder,
    public errorHandlingService: ErrorHandlingService,) { }

  ngOnInit(): void {
    this.intermediateCertForm=new FormGroup({
      certificateName: new FormControl(null, [Validators.required,Validators.minLength(3), Validators.maxLength(20)]),
      intermediateCA:new FormControl(null,[Validators.required,Validators.minLength(3), Validators.maxLength(20)])

    })
  }
  afterTabSelected(event) {
  }
  afterSelectingCertificate(event) {
    console.log("Event Object:", event);
    this.selectedCertId = event.protocolId;
  
    console.log('Selected Protocol Name:', event.protocolName);
    console.log('Selected Protocol ID:', this.selectedCertId);
  }
  download(){
    
  }
  saveCertificate(){
    
  }
}
