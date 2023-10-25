import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteNodeComponent } from './delete-node.component';

describe('DeleteNodeComponent', () => {
  let component: DeleteNodeComponent;
  let fixture: ComponentFixture<DeleteNodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeleteNodeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteNodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit deletedNode event with currentNode', () => {
    // Arrange
    const currentNode: any = { id: 1, name: 'Node 1' }; // Use 'any' type for currentNode

    // Spy on the deletedNode EventEmitter
    spyOn(component.deletedNode, 'emit');

    // Act
    component.currentNode = currentNode;
    component.deleteNode();

    // Assert
    expect(component.deletedNode.emit).toHaveBeenCalledWith(currentNode);
  });

});
