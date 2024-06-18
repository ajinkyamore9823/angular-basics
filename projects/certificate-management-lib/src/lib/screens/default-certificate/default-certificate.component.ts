import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'lib-default-certificate',
  templateUrl: './default-certificate.component.html',
  styleUrls: ['./default-certificate.component.scss']
})
export class DefaultCertificateComponent implements OnInit {
  mainContentOptions = {
    tabs: ['Intermediate Certificate']
  };
  activeSlide = 'Intermediate Certificate';
  RootCertificateOption=[]
  selectedCertId: number ;
  contentOptions = {
    
    tab: ['Intermediate Certificate'],
  };
  defaultCertForm:FormGroup;
  intermediateCertificateOption=[];
  selectedInterCertId:number;
  constructor() { }

  ngOnInit(): void {
    this.defaultCertForm=new FormGroup({
      defaultCertificateName: new FormControl(null, []),
      defaultCA:new FormControl(null,[])

    })
  }
  afterTabSelected(event) {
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
