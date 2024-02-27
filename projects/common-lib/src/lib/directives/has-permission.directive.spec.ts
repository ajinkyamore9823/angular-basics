import { Component, Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HasPermissionDirective } from './has-permission.directive';
import { UserPermissionService } from '../services/user-permission.service';

// Mock the UserPermissionService
class MockUserPermissionService {
  checkAuthority(roleOrPermission: string): boolean {
    // Mock implementation, you can customize as needed
    return true; // Return true to simulate permission granted
  }
}

// Test Component using the directive
@Component({
  template: `
    <div *hasPermission="'admin'" id="adminDiv">Visible for admin</div>
    <div *hasPermission="'user'" id="userDiv">Visible for user</div>
  `,
})
class TestComponent {}

describe('HasPermissionDirective', () => {
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HasPermissionDirective, TestComponent],
      providers: [{ provide: UserPermissionService, useClass: MockUserPermissionService }],
    });

    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges(); // Trigger component initialization
  });

  it('should show elements with permission', () => {
    // Find the elements in the DOM
    const adminElement = fixture.debugElement.query(By.css('#adminDiv')).nativeElement;
    const userElement = fixture.debugElement.query(By.css('#userDiv')).nativeElement;

    // Expect the elements to be present in the DOM since checkAuthority returns true
    expect(adminElement).toBeTruthy();
    expect(userElement).toBeTruthy();
  });

//   it('should hide elements without permission', () => {
//     const adminElement = fixture.debugElement.query(By.css('#adminDiv'));
//     const userElement = fixture.debugElement.query(By.css('#userDiv'));

//     expect(adminElement).toBeFalsy();
//     expect(userElement).toBeFalsy();
//   });   
});
