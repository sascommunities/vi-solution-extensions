import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomTextboxDesktopComponent } from "./custom-textbox-desktop.component";

describe("CustomTextboxDesktopComponent", () => {
  let component: CustomTextboxDesktopComponent;
  let fixture: ComponentFixture<CustomTextboxDesktopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ CustomTextboxDesktopComponent ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomTextboxDesktopComponent);
    component = fixture.componentInstance;
    const childNode = { id: 'test', typeAttributes: {}, attrs: { id: 'test' } };
    fixture.componentRef.setInput('controlApi', {
      control: { getControl: () => childNode, getFieldValue: () => 'sample', state: {} },
      page: { getMode: () => 'View', onChange: () => {}, onPropertyChange: () => () => {} },
    });
    fixture.componentRef.setInput('childNode', childNode);
    fixture.componentRef.setInput('pageModel', { mode: 'View' });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
