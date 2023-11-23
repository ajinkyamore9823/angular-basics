/* tslint:disable:member-ordering */
/**
 * Component providing an input field for searching MatSelect options.
 *
 * Example usage:
 *
 * interface Fleet {
 *  id: string;
 *  name: string;
 * }
 *
 * @Component({
 *   selector: 'my-app-data-selection',
 *   template: `
 *     <mat-form-field>
 *       <mat-select [formControl]="fleetCtrl" placeholder="Fleet">
 *         <mat-select-search [formControl]="fleetFilterCtrl"></mat-select-search>
 *         <mat-option *ngFor="let fleet of filteredFleets | async" [value]="fleet.id">
 *           {{fleet.name}}
 *         </mat-option>
 *       </mat-select>
 *     </mat-form-field>
 *   `
 * })
 * export class DataSelectionComponent implements OnInit, OnDestroy {
 *
 *   // control for the selected fleet
 *   public fleetCtrl: FormControl = new FormControl();
 *   // control for the MatSelect filter keyword
 *   public fleetFilterCtrl: FormControl = new FormControl();
 *
 *   // list of fleets
 *   private fleets: Fleet[] = [{name: 'Fleet A', id: 'A'}, {name: 'Fleet B', id: 'B'}, {name: 'Fleet C', id: 'C'}];
 *   // list of fleets filtered by search keyword
 *   public filteredFleets: ReplaySubject<Fleet[]> = new ReplaySubject<Fleet[]>(1);
 *
 *   // Subject that emits when the component has been destroyed.
 *   private _onDestroy = new Subject<void>();
 *
 *
 *   ngOnInit() {
 *     // load the initial fleet list
 *     this.filteredFleets.next(this.fleets.slice());
 *     // listen for search field value changes
 *     this.fleetFilterCtrl.valueChanges
 *       .pipe(takeUntil(this._onDestroy))
 *       .subscribe(() => {
 *         this.filterFleets();
 *       });
 *   }
 *
 *   ngOnDestroy() {
 *     this._onDestroy.next();
 *     this._onDestroy.complete();
 *   }
 *
 *   private filterFleets() {
 *     if (!this.fleets) {
 *       return;
 *     }
 *
 *     // get the search keyword
 *     let search = this.fleetFilterCtrl.value;
 *     if (!search) {
 *       this.filteredFleets.next(this.fleets.slice());
 *       return;
 *     } else {
 *       search = search.toLowerCase();
 *     }
 *
 *     // filter the fleets
 *     this.filteredFleets.next(
 *       this.fleets.filter(fleet => fleet.name.toLowerCase().indexOf(search) > -1)
 *     );
 *   }
 * }
 */