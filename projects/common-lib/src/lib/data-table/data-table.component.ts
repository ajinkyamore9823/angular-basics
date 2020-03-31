import { Component, ViewChild, OnInit, Input, AfterViewInit, OnDestroy } from '@angular/core';
import { DataTableConfigService } from './data-table-config.service';
import { DataTableDirective } from 'angular-datatables';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'data-table-wrapper',
    templateUrl: './data-table.component.html',
    styleUrls: ['./data-table.component.scss']
})

export class DataTableComponent implements OnInit, AfterViewInit, OnDestroy {

    /**
     * View child of data table component
     */
    @ViewChild(DataTableDirective, { static: false }) dtElement: DataTableDirective;


    /**
     * Input variables  of data table component
     */
    @Input() dataColumns;
    @Input() serverSide = true;
    @Input() listUrl;
    @Input() totalItemsCount;
    @Input() set searchText(value) {
        this.onSearch(value);
    }
    @Input() isFirstAjaxCall = true;
    @Input() dataTableAjaxCallFunc: (dataTablesParameters, callback: (data: any) => void, page) => void;
    @Input() dataTableRowCallBackFunc: (row: Node, data: any, index: number, page) => Node;
    dtOptions: DataTables.Settings = {};
    dtInstance: DataTables.Api = null;
    page = 1;
    pageSize = 8;

    constructor(private  dataTableService: DataTableConfigService, private route: ActivatedRoute, private router: Router) {}

    ngOnInit(): void {
        if (this.serverSide) {
            this.page = this.updatePage(this.route.snapshot.queryParams);
            this.route.queryParams.subscribe(queryParams => {
                this.onQueryParamChange(queryParams);
            });
        }
        this.dataTableInitialize(this.dataColumns);
    }

    ngAfterViewInit() {
        this.getDtInstance(this.dtElement);
    }

    ngOnDestroy() {
        if (this.dtInstance) {
            this.dtInstance.destroy(true);
        }
        this.dtInstance = null;
        this.dtOptions = null;
    }

    /**
     * Datas table initialize
     * @param columns columns
     */
    dataTableInitialize(columns) {
        this.dtOptions = this.dataTableService
            .generateDtOption(columns, this.serverSide, this.serverSide ? (this.page === null ? 0 : (this.page - 1) * this.pageSize) : 0);
        this.dtOptions.ajax = (dataTablesParameters: any, callback) => {
            if (this.serverSide && this.listUrl) {
                this.router.navigate([this.listUrl], {queryParams: { page: this.page} });
            }
            this.dataTableAjaxCallFunc(dataTablesParameters, callback, this.page);
        };
        if (this.dataTableRowCallBackFunc) {
            this.dtOptions.rowCallback = (row: Node, data: any, index: number) => {
                this.dataTableRowCallBackFunc(row, data, index, this.page);
            };
        }
    }

    /**
     * Reloads data table
     * @param resetPaging reset the page no.
     */
    reloadData(resetPaging) {
        if (this.dtInstance) {
            this.dtInstance.ajax.reload(this.dataTableService.callback, resetPaging);
        }
    }

    /**
     * Determines whether search on inout text of DataTable
     * @param value search text of input
     */
    onSearch(value: string): void {
        if (this.serverSide) {
            this.resetPage();
            this.reloadData(true);
        } else if (this.dtInstance) {
            this.dtInstance.search(value);
            this.dtInstance.draw();
        }
    }

    /**
     * clear search value
     */
    clearSearchValue() {
        if (this.dtInstance) {
            this.dtInstance.search('');
        }
    }

    /**
     * Gets datatable instance
     */
    getDtInstance(dtElement: DataTableDirective): void {
        if (dtElement) {
            dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
                this.dtInstance = dtInstance;
                this.addTableListener();
            });
        }
    }

    /**
     * add table page change listener
     */
    addTableListener() {
        this.dtInstance.on('page.dt', (e, setting) => {
            this.page = this.dtInstance.page() + 1 ;
        });
    }


    /**
     * called when query params changes
     * @param queryParams query params of current route
     */
    onQueryParamChange(queryParams) {
        if (this.isFirstAjaxCall) {
            return;
        }
        const page = this.updatePage(queryParams);
        if (queryParams.page !== undefined && queryParams.page !== null && queryParams.page !== 1 && queryParams.page !== page) {
            this.router.navigate([this.listUrl], {queryParams: { page: this.page} });
        }
        if (page !== this.page) {
        this.dtInstance.page(page - 1).draw('page');
        }
    }

    /**
     * update current page
     * @param queryParams queryParams of activated route
     */
    updatePage(queryParams): number {
        if (queryParams.page !== undefined && queryParams.page !== null) {
        let page = +queryParams.page;
        if (page <= 0 || ( !this.isFirstAjaxCall && page > Math.ceil(this.totalItemsCount / this.pageSize))) {
            page = 1;
        }
        return page;
        }
        return 1;
    }

    /**
     * Resets page to 1
     */
    resetPage() {
        this.page = 1;
    }
}