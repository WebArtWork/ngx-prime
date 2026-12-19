import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ListboxModule } from '@wawjs/ngx-prime/listbox';

interface City {
    name: string;
    code: string;
}

// PrimeNG Listbox markup with ngModel.
@Component({
    imports: [ListboxModule, FormsModule],
    template: `<p-listbox [options]="cities" [(ngModel)]="selected" optionLabel="name" [multiple]="multiple" [readonly]="readonly" [disabled]="disabled" [selectOnFocus]="selectOnFocus" />`
})
class Host {
    cities: City[] = [
        { name: 'New York', code: 'NY' },
        { name: 'Rome', code: 'RM' },
        { name: 'London', code: 'LDN' }
    ];
    selected: City | City[] | undefined;
    multiple = false;
    readonly = false;
    selectOnFocus = false;
    disabled = false;
}

async function render(multiple = false, readonly = false) {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.multiple = multiple;
    fixture.componentInstance.readonly = readonly;
    await fixture.whenStable();
    const list = fixture.nativeElement.querySelector('[role="listbox"]') as HTMLElement;
    const options = Array.from(fixture.nativeElement.querySelectorAll('[role="option"]')) as HTMLElement[];
    return { fixture, list, options };
}

describe('Listbox with PrimeNG markup', () => {
    it('renders a listbox with one option per item and settles', async () => {
        const { list, options } = await render();
        expect(list).toBeTruthy();
        expect(options.map((o) => o.textContent?.trim())).toEqual(['New York', 'Rome', 'London']);
    });

    it('writes the clicked option to ngModel and marks it selected', async () => {
        const { fixture, options } = await render();
        options[1].click();
        await fixture.whenStable();
        expect(fixture.componentInstance.selected).toEqual({ name: 'Rome', code: 'RM' });
        expect(options[1].getAttribute('aria-selected')).toBe('true');
    });

    it('collects several options when multiple is set', async () => {
        const { fixture, options, list } = await render(true);
        expect(list.getAttribute('aria-multiselectable')).toBe('true');
        options[0].click();
        options[2].click();
        await fixture.whenStable();
        expect((fixture.componentInstance.selected as City[]).map((c) => c.code)).toEqual(['NY', 'LDN']);
    });

    it('does not select all with Ctrl+A when readonly', async () => {
        const { fixture, list } = await render(true, true);
        list.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyA', key: 'a', ctrlKey: true, bubbles: true, cancelable: true }));
        await fixture.whenStable();
        expect(fixture.componentInstance.selected).toBeUndefined();
    });

    it('selects all with Ctrl+A when not readonly', async () => {
        const { fixture, list } = await render(true);
        list.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyA', key: 'a', ctrlKey: true, bubbles: true, cancelable: true }));
        await fixture.whenStable();
        expect((fixture.componentInstance.selected as City[]).length).toBe(3);
    });

    it('does not change the value with Shift+Arrow range selection when readonly', async () => {
        const { fixture, list } = await render(true, true);
        list.dispatchEvent(new FocusEvent('focus'));
        list.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowDown', shiftKey: true, bubbles: true, cancelable: true }));
        list.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowDown', shiftKey: true, bubbles: true, cancelable: true }));
        await fixture.whenStable();
        expect(fixture.componentInstance.selected).toBeUndefined();
    });

    it('selects a clicked option once when selectOnFocus is set', async () => {
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
        const fixture = TestBed.createComponent(Host);
        fixture.componentInstance.selectOnFocus = true;
        await fixture.whenStable();
        const options = Array.from(fixture.nativeElement.querySelectorAll('[role="option"]')) as HTMLElement[];

        options[1].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        options[1].click();
        await fixture.whenStable();

        expect(fixture.componentInstance.selected).toEqual({ name: 'Rome', code: 'RM' });
    });

    it('selects a hovered and clicked option once when selectOnFocus is set', async () => {
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
        const fixture = TestBed.createComponent(Host);
        fixture.componentInstance.selectOnFocus = true;
        await fixture.whenStable();
        const list = fixture.nativeElement.querySelector('[role="listbox"]') as HTMLElement;
        const options = Array.from(fixture.nativeElement.querySelectorAll('[role="option"]')) as HTMLElement[];

        list.dispatchEvent(new FocusEvent('focus'));
        await fixture.whenStable();
        options[2].dispatchEvent(new MouseEvent('mouseenter'));
        options[2].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        options[2].click();
        await fixture.whenStable();

        expect(fixture.componentInstance.selected).toEqual({ name: 'London', code: 'LDN' });
    });

    it('ignores Ctrl+A and Shift+Arrow when disabled', async () => {
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
        const fixture = TestBed.createComponent(Host);
        fixture.componentInstance.multiple = true;
        fixture.componentInstance.disabled = true;
        await fixture.whenStable();
        const list = fixture.nativeElement.querySelector('[role="listbox"]') as HTMLElement;

        list.dispatchEvent(new FocusEvent('focus'));
        list.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyA', key: 'a', ctrlKey: true, bubbles: true, cancelable: true }));
        list.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowDown', shiftKey: true, bubbles: true, cancelable: true }));
        await fixture.whenStable();

        expect(fixture.componentInstance.selected).toBeUndefined();
    });

    it('sets aria-multiselectable from multiple', async () => {
        const single = await render();
        expect(single.list.getAttribute('aria-multiselectable')).toBe('false');
        TestBed.resetTestingModule();

        const multi = await render(true);
        expect(multi.list.getAttribute('aria-multiselectable')).toBe('true');
    });
});
