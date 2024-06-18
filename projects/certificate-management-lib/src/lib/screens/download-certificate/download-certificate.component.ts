import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'lib-download-certificate',
  templateUrl: './download-certificate.component.html',
  styleUrls: ['./download-certificate.component.scss']
})
export class DownloadCertificateComponent implements OnInit {
  mainContentOptions = {
    tabs: ['Get Certificate']
  };
  activeSlide = 'Get Certificate';
  certificateOption = [

  ];
  selectedCertId: number ;
  contentOptions = {
    
    tab: ['Get Certificate'],
  };
  downloadCerticateForm:FormGroup;
  constructor(private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
  }
  afterTabSelected(event) {
    this.router.navigate([`/screens/data-science/battery-range-prediction/${event}`]);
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
