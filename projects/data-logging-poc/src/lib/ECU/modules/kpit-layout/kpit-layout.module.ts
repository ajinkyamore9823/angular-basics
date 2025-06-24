import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import { MatSliderModule } from '@angular/material/slider';
//import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatExpansionModule} from '@angular/material/expansion';
import { MatSidenavModule } from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list'; 
import {MatIconModule} from '@angular/material/icon'; 
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatMenuModule} from '@angular/material/menu';
import {MatFormFieldModule } from '@angular/material/form-field'
import {MatTableModule} from '@angular/material/table';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatInputModule} from '@angular/material/input';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSortModule} from '@angular/material/sort';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {MatTreeModule} from '@angular/material/tree';
import {MatCardModule} from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';

 const material=[
  MatTooltipModule,
  MatSliderModule,MatExpansionModule,
  MatSidenavModule,MatListModule,MatIconModule,MatToolbarModule,
  MatMenuModule,MatFormFieldModule,MatTableModule,MatGridListModule,
  MatButtonModule,MatInputModule,MatSnackBarModule,MatCheckboxModule,
  MatPaginatorModule,MatSortModule,DragDropModule,MatTreeModule, MatCardModule ,MatSelectModule,
  MatSlideToggleModule
]


@NgModule({
  
  imports: [CommonModule],
  exports:[material]
})
export class KpitLayoutModule { }
