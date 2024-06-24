import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CertificateControllerService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';

@Component({
  selector: 'lib-intermediate-certificate',
  templateUrl: './intermediate-certificate.component.html',
  styleUrls: ['./intermediate-certificate.component.scss']
})
export class IntermediateCertificateComponent implements OnInit {
  
  certificateOption = [
  ];
  selectedCertId: number;
  intermediateCertForm:FormGroup;
  constructor(
    public errorHandlingService: ErrorHandlingService,
    private certificateService:CertificateControllerService) { }

  ngOnInit(): void {
    this.intermediateCertForm = new FormGroup({
      certificateName: new FormControl(null, [Validators.required,Validators.minLength(3), 
      Validators.maxLength(64),Validators.pattern(/^[a-zA-Z0-9-]+$/)]),
      intermediateCA:new FormControl(null,[Validators.required,Validators.minLength(3), 
      Validators.maxLength(20),Validators.pattern(/^[a-zA-Z0-9-.]+$/)])
    })
    this.getRootCertificate()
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
  getRootCertificate(){
    let certificate='root';
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId).subscribe((certDetails:any)=>{
      console.log('response is here',certDetails);
      certDetails.certificateNames.map((name)=>{
console.log('names',name)
this.certificateOption.push(name)
      })
    })
  }
}
