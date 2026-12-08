import { TestBed } from '@angular/core/testing';
import { IdentitySelectionExampleComponent } from './identity-select.component';

it('stores the selection in the bound VI field and reads it back', () => {
  const fixture = TestBed.createComponent(IdentitySelectionExampleComponent);
  let stored = '';
  fixture.componentRef.setInput('childNode', { typeAttributes: {} });
  fixture.componentRef.setInput('controlApi', {
    control: {
      state: { onChange: vi.fn() },
      getFieldValue: () => stored,
      setFieldValue: (value: string) => { stored = value; },
    },
    page: { getMode: () => 'Edit', onChange: vi.fn(), onPropertyChange: vi.fn() },
  });
  fixture.detectChanges();
  const selection = [{ id: 'example-user', type: 'user' }];
  fixture.nativeElement.querySelector('svi-identity-select')
    .dispatchEvent(new CustomEvent('modelChanged', { detail: selection }));
  expect(JSON.parse(stored)).toEqual(selection);
  expect(fixture.componentInstance.selectedIdentities).toEqual(selection);
});
