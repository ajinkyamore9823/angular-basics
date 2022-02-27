import { Component, OnInit, Input } from '@angular/core';
import { TabLink } from '../kpit-component/models/layout-model';
import { CryptoServiceService } from '../services/crypto-service.service';

@Component({
  selector: 'lib-tabs-layout-old',
  templateUrl: './tabs-layout.component.html',
  styleUrls: ['./tabs-layout.component.scss']
})
export class TabsLayoutComponentOld implements OnInit {

  @Input() links: TabLink[];
  theme: any;

  constructor(private cryptoService: CryptoServiceService) {
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;
   }

  ngOnInit() {
  }

}
