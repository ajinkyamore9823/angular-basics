import { TestBed, ComponentFixture, async, fakeAsync, tick } from '@angular/core/testing';
import { DataTableComponent } from './data-table.component';
import { DataTablesModule } from 'angular-datatables';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';

const columnsData = [
    {
      title: 'FLEET ADMIN ',
      responsivePriority: 1,
    }, {
      title: 'EMAIL ',
      data: 'email',
      orderable: false,
      render: (email, type) => {
        if (type === 'display') {
          return email;
        } else {
          return email;
        }
      }
    }, {
      title: 'CONTACT NO ',
      data: 'telephoneNumber',
      orderable: false,
      render: (telephoneNumber, type) => {
        if (type === 'display') {
          return '<span class="word-wrap">' + telephoneNumber + '</span>';
        } else {
          return telephoneNumber;
        }
      }
    }, {
      title: 'STATUS ',
      data: 'status'
    }
  ];

describe('DataTableComponent', () => {
    let component: DataTableComponent;
    let fixture: ComponentFixture<DataTableComponent>;
    let dataTableServiceMock: any;
    let dtInstanceMock: any;  

    dataTableServiceMock = {
      callback: jasmine.createSpy('callback')
    };
  
    dtInstanceMock = {
      ajax: {
        reload: jasmine.createSpy('reload')
      }
    };
  
    const setup = async (isFirstAjaxCall = true) => {
        TestBed.configureTestingModule({
        imports: [DataTablesModule, RouterTestingModule],
        declarations: [DataTableComponent],
        providers: [
            { provide: ActivatedRoute, useValue: { snapshot: {queryParams: { page: 1}}, queryParams: of({ page: 2}) } }
        ]
        }).compileComponents();

        fixture = TestBed.createComponent(DataTableComponent);
        component = fixture.componentInstance;
        component.dataColumns = columnsData;
        component.isFirstAjaxCall = isFirstAjaxCall;
        component.dataTableAjaxCallFunc = () => {};
        component.dataTableRowCallBackFunc = (row: Node, data: any, index: number) => row;
        fixture.detectChanges();
    };

    it('should create', () => {
        setup();
        expect(component).toBeTruthy();
    });
});
