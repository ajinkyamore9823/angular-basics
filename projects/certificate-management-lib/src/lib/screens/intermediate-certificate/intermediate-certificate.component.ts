import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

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
  constructor() { }

  ngOnInit(): void {
    this.intermediateCertForm=new FormGroup({
      certificateName: new FormControl(null, []),
      intermediateCA:new FormControl(null,[])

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
