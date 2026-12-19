import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TabsModule } from '@wawjs/ngx-prime/tabs';

// PrimeNG Tabs markup, with number values as in PrimeNG apps.
@Component({
    imports: [TabsModule],
    template: `
        <p-tabs [(value)]="value" [selectOnFocus]="selectOnFocus()">
            <p-tablist>
                <p-tab [value]="0">Header I</p-tab>
                <p-tab [value]="1">Header II</p-tab>
                <p-tab [value]="2" [disabled]="true">Header III</p-tab>
                <p-tab [value]="3">Header IV</p-tab>
            </p-tablist>
            <p-tabpanels>
                <p-tabpanel [value]="0">Content I</p-tabpanel>
                <p-tabpanel [value]="1">Content II</p-tabpanel>
                <p-tabpanel [value]="2">Content III</p-tabpanel>
                <p-tabpanel [value]="3">Content IV</p-tabpanel>
            </p-tabpanels>
        </p-tabs>
    `
})
class Host {
    value = signal<string | number | undefined>(0);
    selectOnFocus = signal(false);
}

async function render() {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const tabs = Array.from(fixture.nativeElement.querySelectorAll('p-tab')) as HTMLElement[];
    const panels = Array.from(fixture.nativeElement.querySelectorAll('p-tabpanel')) as HTMLElement[];
    const selected = () => tabs.map((t) => t.getAttribute('aria-selected'));
    return { fixture, tabs, panels, selected };
}

function key(el: HTMLElement, code: string) {
    el.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true }));
}

describe('Tabs with PrimeNG markup', () => {
    it('selects the tab with the number value and shows only its panel', async () => {
        const { panels, selected } = await render();
        expect(selected()).toEqual(['true', 'false', 'false', 'false']);
        expect(panels.map((p) => p.hidden)).toEqual([false, true, true, true]);
    });

    it('renders the WAI-ARIA tabs pattern', async () => {
        const { tabs, panels } = await render();
        expect(tabs[0].getAttribute('role')).toBe('tab');
        expect(tabs[0].getAttribute('tabindex')).toBe('0');
        expect(tabs[1].getAttribute('tabindex')).toBe('-1');
        expect(tabs[0].getAttribute('aria-controls')).toBe(panels[0].id);
        expect(panels[0].getAttribute('role')).toBe('tabpanel');
        expect(panels[0].getAttribute('aria-labelledby')).toBe(tabs[0].id);
    });

    it('changes the two-way value on click and keeps the number type', async () => {
        const { fixture, tabs, selected } = await render();
        tabs[1].click();
        await fixture.whenStable();
        expect(selected()).toEqual(['false', 'true', 'false', 'false']);
        expect(fixture.componentInstance.value()).toBe(1);
    });

    it('ignores a click on a disabled tab', async () => {
        const { fixture, tabs } = await render();
        tabs[2].click();
        await fixture.whenStable();
        expect(fixture.componentInstance.value()).toBe(0);
    });

    it('moves focus with arrow keys past disabled tabs and selects with Enter', async () => {
        const { fixture, tabs } = await render();
        tabs[1].focus();
        key(tabs[1], 'ArrowRight');
        expect(document.activeElement).toBe(tabs[3]);
        key(tabs[3], 'Home');
        expect(document.activeElement).toBe(tabs[0]);
        key(tabs[0], 'ArrowLeft');
        expect(document.activeElement).toBe(tabs[3]);
        key(tabs[3], 'Enter');
        await fixture.whenStable();
        expect(fixture.componentInstance.value()).toBe(3);
    });

    it('selects on focus when selectOnFocus is set', async () => {
        const { fixture, tabs } = await render();
        fixture.componentInstance.selectOnFocus.set(true);
        await fixture.whenStable();
        tabs[1].focus();
        tabs[1].dispatchEvent(new FocusEvent('focus'));
        await fixture.whenStable();
        expect(fixture.componentInstance.value()).toBe(1);
    });

    it('keeps the first enabled tab reachable when no tab is selected', async () => {
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
        const fixture = TestBed.createComponent(Host);
        fixture.componentInstance.value.set(undefined);
        await fixture.whenStable();
        const tabs = Array.from(fixture.nativeElement.querySelectorAll('p-tab')) as HTMLElement[];

        expect(tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['0', '-1', '-1', '-1']);
    });
});
