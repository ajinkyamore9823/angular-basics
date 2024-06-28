import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnInit, ViewChildren } from '@angular/core';

@Component({
  selector: 'lib-generic-collapsible-table',
  templateUrl: './generic-collapsible-table.component.html',
  /*
    // jscpd:ignore-start
  */
  styleUrls: ['./generic-collapsible-table.component.css'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({
        height: '0px',
        minHeight: '0',
        visibility: 'hidden'
      })),
      state('expanded', style({
        height: '*',
        visibility: 'visible'
      })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class GenericCollapsibleTableComponent implements OnInit {
  /*
    // jscpd:ignore-end
  */
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;

  public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#']; // ['CAMPAIGN NAME ', 'UPDATE STATUS', 'TIMESTAMP', "#"];

  public expandedElement: any;

  toggleRow(element: any) {
    console.log(element);
    element.submanifest && (element.submanifest as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
  }
  constructor() { }

  ngOnInit(): void {
    this.dataSource = [
      {
        'Collection Name': 'OpSoftwareManifest',
        'Device Type': '47',
        'Version No.': '3.4.16-b41_master_ny',
        'Software components file name': 'C3E-UpgradeSet.zip',
        submanifestcal: [
          {
            'Activation Time': '',
            'Version No.': '01.15',
            'Component File Name': 'bsp-base-01.15-0c3erepacked.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.4.16.b41_master_ny',
            'Component File Name': 'c3edeploymentconfig-3.4.16.b41_master_ny-0.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.1.0_master_ny_b3',
            'Component File Name': 'C3EInjector-3.1.0-master-ny-b3-r0.0.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '6.1.4_master_b85',
            'Component File Name': 'C3EPlatform-6.1.4-master-b85-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '1.3',
            'Component File Name': 'cellular-modem-firmware-1.3-5.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.1.4_master_ny_b78',
            'Component File Name': 'CMDService-3.1.4-master-ny-b78-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.0.2_master_ny_b26',
            'Component File Name': 'COMService-3.0.2-master-ny-b26-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '1.1.2',
            'Component File Name': 'cts-syslog-1.1.2.armv7-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.2.0_master_ny_b101',
            'Component File Name': 'DAPService-3.2.0-master-ny-b101-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '55.1.0_master_b279',
            'Component File Name': 'DCPService-55.1.0-master-b279-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '18.0.0_master_b89',
            'Component File Name': 'DeltalistService-18.0.0-master-b89-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.1.2',
            'Component File Name': 'downloadservice-3.1.2.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '44.0.0_master_b302',
            'Component File Name': 'FMAService-44.0.0-master-b302-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '1.2.1_master_b15',
            'Component File Name': 'getgmicert-1.2.1-master-b15-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '4.1.0_master_b32',
            'Component File Name': 'gmidriver-4.1.0-master-b32-r0.0.armv7ahf_vfp_neon-gmitool.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '1.3.0',
            'Component File Name': 'HMINodeModules-1.3.0-1.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.1.1_master_ny_b11',
            'Component File Name': 'HMIService-3.1.1-master-ny-b11-r0.0.armv7ahf_vfp_neon-applications-NewYork.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.0.4_master_ny_b50',
            'Component File Name': 'HSMService-3.0.4-master-ny-b50-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '26.0.0_master_b216',
            'Component File Name': 'HWService-26.0.0-master-b216-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '0.3',
            'Component File Name': 'ifmetric-0.3-r0.1.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '01.016',
            'Component File Name': 'linux-devicetree-01.016-0c3e.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '4.1.21_rt13_WR8.0.0.21_preempt_rt',
            'Component File Name': 'linux-image-4.1.21_rt13_WR8.0.0.21_preempt_rt-1.15.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '2.9.0',
            'Component File Name': 'log4cpp-2.9.0-r0.1.armv7ahf_vfp_neon-sharedlibraries.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '5.3.1',
            'Component File Name': 'ndds-5.3.1_armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '6.0.1',
            'Component File Name': 'ndds-6.0.1_armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '4.2.8p4',
            'Component File Name': 'ntp-4.2.8p4-r0.1.0.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '4.2.8p4',
            'Component File Name': 'ntp-tickadj-4.2.8p4-r0.1.0.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '1.0',
            'Component File Name': 'nytimezone-1.0-0.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '03.01',
            'Component File Name': 'oldgmicerts-03.01-0c3e.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '7.1p1',
            'Component File Name': 'openssh-sftp-server-7.1p1-r0.0.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '1.2.1',
            'Component File Name': 'pam-plugin-tally2-1.2.1-r5.0.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '01.010.00.0.02768',
            'Component File Name': 'pepperyzin-pmu-firmware-01.010.00.0.02768-1.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.0.4_master_ny_b75',
            'Component File Name': 'PERService-3.0.4-master-ny-b75-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '14.1.3169',
            'Component File Name': 'raima_14.1.3169_armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '14.1.3169',
            'Component File Name': 'raima_14.1.3169_armv7ahf_vfp_neon-sharedlibraries.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.0.2',
            'Component File Name': 'reportingservice-3.0.2.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '2.0.7',
            'Component File Name': 'SDL2-2.0.7-r0.0.armv7ahf_vfp_neon.-sharedlibraries.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '2.0.4',
            'Component File Name': 'SDL2_mixer-2.0.4-r0.0.armv7ahf_vfp_neon.-sharedlibraries.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '32.0.2_master_b253',
            'Component File Name': 'SUPService-32.0.2-master-b253-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '1.1.3_master_b7',
            'Component File Name': 'SyncEmployeeTable-1.1.3-master-b7-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '4.3.0',
            'Component File Name': 'ti-bsl-scripter-4.3.0-r0.1.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '2.5.3',
            'Component File Name': 'tinyxml-2.5.3-r0.1.armv7ahf_vfp_neon-sharedlibraries.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '34.0.1_master_b112',
            'Component File Name': 'TPIService-34.0.1-master-b112-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '01.12.12',
            'Component File Name': 'uBoot-01.12.12-0c3e.armv7ahf_vfp_neon.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '3.1.0_master_ny_b28',
            'Component File Name': 'VLUService-3.1.0-master-ny-b28-r0.0.armv7ahf_vfp_neon-applications.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': '01.016',
            'Component File Name': 'wl18xx-conf-01.016-0c3e.noarch.rpm'
          },
          {
            'Activation Time': '',
            'Version No.': 'zulu8.33.0.134_jdk1.8.0_192',
            'Component File Name': 'zulu8.33.0.134_jdk1.8.0_192-0.noarch.rpm'
          }
        ]
      }
    ]; // [{ 'CAMPAIGN NAME': 'XYZ', 'UPDATE STATUS': 'SOFTWARE COMPONENT UPDATE', TIMESTAMP: new Date() }]
  }

}
