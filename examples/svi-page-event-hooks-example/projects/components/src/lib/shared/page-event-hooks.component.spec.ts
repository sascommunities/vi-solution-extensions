import { TestBed } from '@angular/core/testing';
import { PageEventHooksComponent } from './page-event-hooks.component';

it('adds the configured prefix only once before saving', async () => {
  vi.stubGlobal('sas', {});
  const fixture = TestBed.createComponent(PageEventHooksComponent);
  let value = 'example';
  const addPreHook = vi.fn((_hook: { exec(): Promise<void> }) => vi.fn());
  const childNode = { attrs: { id: 'sample' }, typeAttributes: {
    dataSource: 'title', addText: true, prefix: 'TEST-',
  } };
  fixture.componentRef.setInput('controlApi', {
    control: {
      getControl: () => childNode, getFieldValue: () => value,
      setFieldValue: (next: string) => { value = next; }, state: { onChange: vi.fn() },
    },
    page: {
      getMode: () => 'Edit', onChange: vi.fn(), onPropertyChange: vi.fn(),
      events: { getPageEvent: () => ({ addPreHook, addPostHook: () => vi.fn() }) },
    },
  });
  fixture.detectChanges();
  const [hook] = addPreHook.mock.calls[0];
  await hook.exec();
  await hook.exec();
  expect(value).toBe('TEST-example');
});
