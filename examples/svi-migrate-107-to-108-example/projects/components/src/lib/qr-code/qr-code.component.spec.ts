import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QrCodeComponent } from "./qr-code.component";

describe("QrCodeComponent", () => {
  let component: QrCodeComponent;
  let fixture: ComponentFixture<QrCodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QrCodeComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QrCodeComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('childNode', { typeAttributes: { dataSource: 'url' } });
    fixture.componentRef.setInput('pageModel', { mode: 'View', data: { url: '' } });
    fixture.componentRef.setInput('controlApi', { page: { onChange: () => {} } });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
