import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MenuItem } from '@wawjs/ngx-prime/api';
import { MenuModule } from '@wawjs/ngx-prime/menu';

// PrimeNG Menu markup with a command on each item.
@Component({
    imports: [MenuModule],
    template: `<p-menu [model]="items" />`
})
class Host {
    clicked: string[] = [];
    items: MenuItem[] = [
        { label: 'New', icon: 'pi pi-plus', command: () => this.clicked.push('New') },
        { label: 'Search', icon: 'pi pi-search', disabled: true },
        { label: 'Delete', icon: 'pi pi-trash', command: () => this.clicked.push('Delete') }
    ];
}

// PrimeNG Menu markup with a custom item template made of plain text.
@Component({
    imports: [MenuModule],
    template: `
        <p-menu [model]="items">
            <ng-template #item let-item
                ><span class="custom">{{ item.label }}</span></ng-template
            >
        </p-menu>
    `
})
class TemplateHost {
    clicked: string[] = [];
    items: MenuItem[] = [{ label: 'New', command: () => this.clicked.push('New') }];
}

async function render() {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const list = fixture.nativeElement.querySelector('[role="menu"]') as HTMLElement;
    const items = Array.from(fixture.nativeElement.querySelectorAll('[role="menuitem"]')) as HTMLElement[];
    return { fixture, list, items };
}

function key(el: HTMLElement, code: string) {
    el.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true }));
}

describe('Menu with PrimeNG markup', () => {
    it('renders the WAI-ARIA menu pattern with one focusable list', async () => {
        const { list, items } = await render();
        expect(items.map((i) => i.textContent?.trim())).toEqual(['New', 'Search', 'Delete']);
        expect(list.getAttribute('tabindex')).toBe('0');
        expect(items[1].getAttribute('aria-disabled')).toBe('true');
    });

    it('moves the active item with arrow keys past disabled items and runs it with Enter', async () => {
        const { fixture, list, items } = await render();
        list.focus();
        list.dispatchEvent(new FocusEvent('focus'));
        await fixture.whenStable();
        expect(list.getAttribute('aria-activedescendant')).toBe(items[0].id);

        key(list, 'ArrowDown');
        await fixture.whenStable();
        expect(list.getAttribute('aria-activedescendant')).toBe(items[2].id);

        key(list, 'Enter');
        await fixture.whenStable();
        expect(fixture.componentInstance.clicked).toEqual(['Delete']);
    });

    it('runs an item command on click', async () => {
        const { fixture, items } = await render();
        (items[0].querySelector('a') as HTMLElement).click();
        await fixture.whenStable();
        expect(fixture.componentInstance.clicked).toEqual(['New']);
    });

    it('runs the command with Enter when a custom item template has no link', async () => {
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
        const fixture = TestBed.createComponent(TemplateHost);
        await fixture.whenStable();
        const list = fixture.nativeElement.querySelector('[role="menu"]') as HTMLElement;

        list.focus();
        list.dispatchEvent(new FocusEvent('focus'));
        await fixture.whenStable();
        key(list, 'Enter');
        await fixture.whenStable();

        expect(fixture.componentInstance.clicked).toEqual(['New']);
    });
});
