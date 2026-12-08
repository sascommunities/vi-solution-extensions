import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomTextboxMobileComponent } from "./custom-textbox-mobile.component";

describe("CustomTextboxMobileComponent", () => {
  let component: CustomTextboxMobileComponent;
  let fixture: ComponentFixture<CustomTextboxMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ CustomTextboxMobileComponent ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomTextboxMobileComponent);
    component = fixture.componentInstance;
    vi.stubGlobal('sas', {});
    const childNode = { id: 'test', typeAttributes: {}, attrs: { id: 'test' } };
    fixture.componentRef.setInput('controlApi', {
      control: { getControl: () => childNode, getFieldValue: () => 'sample', state: {} },
      page: { getMode: () => 'View', onChange: () => {}, onPropertyChange: () => () => {} },
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
