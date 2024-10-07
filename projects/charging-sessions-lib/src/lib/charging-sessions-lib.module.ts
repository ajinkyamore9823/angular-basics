import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ChargingSessionsLibComponent } from './charging-sessions-lib.component';
import { ChargingSessionsComponent } from './screens/charging-sessions/charging-sessions.component';
import { GraphComponent } from './components/graph/graph.component';
/*
    // jscpd:ignore-start
  */


import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatListModule } from '@angular/material/list';
import { MatIconModule, } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatMenuModule } from '@angular/material/menu';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatButtonModule} from '@angular/material/button';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientModule } from '@angular/common/http';
import { FlexLayoutModule } from "@angular/flex-layout";
import { MatCheckboxModule } from '@angular/material/checkbox';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { ChargingSessionsRoutingModule } from './charging-sessions-routing.module';
import { SelectedTableContentComponent } from './screens/selected-table-content/selected-table-content.component';
import { SecondlevelviewComponent } from './screens/secondlevelview/secondlevelview.component';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


@NgModule({
  declarations: [
    ChargingSessionsLibComponent,
    ChargingSessionsComponent,
    GraphComponent,
    SelectedTableContentComponent,
    SecondlevelviewComponent,
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    CommonModule,
    MatCheckboxModule,
    MatTooltipModule,
    MatCardModule,
    MatTableModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatButtonToggleModule,
    MatSlideToggleModule,
    MatExpansionModule,
    NgxChartsModule,
    MatPaginatorModule,
    MatSnackBarModule,
    HttpClientModule,
    // FlexLayoutModule,
    ChargingSessionsRoutingModule,
    CommonLibModule
  ],
  exports: [
    ChargingSessionsLibComponent,
    ChargingSessionsComponent,
    GraphComponent,
    // FlexLayoutModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChargingSessionsLibModule { }
/*
    // jscpd:ignore-end
  */