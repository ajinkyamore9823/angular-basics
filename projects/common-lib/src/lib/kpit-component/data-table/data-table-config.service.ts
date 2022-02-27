import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

export class DataTablesResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataTableConfigService {


  /**
   * Local variables of data table config service
   */
  public sortIcons = '<img id="sort-neutral" src="assets/img/icon/sort-neutral.svg" alt="sort-neutral">'
    + '<img id="sort-up" src="assets/img/icon/sort-up.png" alt="sort-up">'
    + '<img id="sort-down" src="assets/img/icon/sort-down.svg" alt="sort-down">';

  constructor() {
  }

  searchLatest(searchTerm: Observable<string>) {
    return searchTerm.pipe(
        debounceTime(400), // drops previous pending delayed emissions if a new value arrives within 400ms
        distinctUntilChanged() // compares the previous emitted value and current emitted value before going to next step
      );
  }

  /**
   * Updates title
   * @param columnsData cloumn data
   * @returns updated column data
   */
  updateTitle(columnsData: [DataTables.ColumnSettings]): [DataTables.ColumnSettings] {
    for (const column of columnsData) {
      column.title = column.title + this.sortIcons;
      column.defaultContent =  '-';
    }
    return columnsData;
  }


  /**
   * Generates datatable option
   * @param columnsData column data
   * @param serverSidePaginationEnable server side pagination enable
   * @returns datatable option
   */
  generateDtOption(columnsData: [DataTables.ColumnSettings], serverSidePaginationEnable, initialRecord = 0): DataTables.Settings {
    columnsData = this.updateTitle(columnsData);
    const dtOptions: DataTables.Settings = {
      displayStart: initialRecord,
      responsive: true,
      searching: true,
      lengthChange: false,
      ordering: !serverSidePaginationEnable,
      info: true,
      dom: 'lrtip',
      autoWidth: false,
      pagingType: 'full_numbers',
      pageLength: 8,
      language: {
        paginate: {
          next: '<i class="fa fa-caret-right" aria-hidden="true"></i>',
          previous: '<i class="fa fa-caret-left" aria-hidden="true"></i>',
          first: 'First',
          last: 'Last'
        },
        processing: '',
        loadingRecords: '  ',
        zeroRecords: 'No Data Available',
        emptyTable: 'No Data Available'
      },
      columns: columnsData,
      columnDefs: [
        { orderable: false, targets: 'action' },
        { searchable: false, targets: 'action' }
      ],
      search: {
        smart: false
      },
      serverSide: serverSidePaginationEnable,
      processing: true,
      infoCallback: (settings, start: number, end: number, mnax: number, total: number, pre: string) => {
        return '';
      },
      initComplete: (setting, json): void => {
      }
    };
    return dtOptions;
  }

  /**
   * Callbacks data table config service
   * @param json response JSON
   */
  callback(json) {
    console.log(json);
  }


  /**
   * Determines whether null is
   * @param obj object
   * @param key key of object
   * @returns  true when value of key in object is null
   */
  isNull(obj, key) {
    return (key !== 'profilePictureUrl') && (obj[key] === null || obj[key] === undefined || obj[key] === 'null');
  }

  /**
   * Replaces null
   * @param obj object
   * @returns  obj with replacement of null values with '-'
   */
  replaceNull(obj) {
    const objKeys = Object.keys(obj);
    objKeys.forEach((key) => {
      const jsonKeys = Object.keys(obj[key]);
      jsonKeys.forEach((jsonKey) => {
        if (this.isNull(obj[key], jsonKey)) {
          obj[key][jsonKey] = '-';
        }
      });
    });
    return obj;
  }


  /**
   * to ellipsis
   * @param data value of column
   * @param [cutoffLength] max length to be shown in column
   * @returns value to be displayed in column
   */
  dtToEllipsis(data, cutoffLength?) {
    const cutoff = cutoffLength ? cutoffLength : 25;
    if (data === null || data === undefined || data === '') {
      return data;
    }
    if ( data.length <= cutoff ) {
      return '<span class="word-wrap">' + data + '</span>';
    }
    const shortened = data.substr(0, cutoff);
    return '<span class="word-wrap" title="' + data + '">' + shortened + '&#8230;</span>';
  }
}
