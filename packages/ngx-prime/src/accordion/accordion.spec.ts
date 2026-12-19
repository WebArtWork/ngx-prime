import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AccordionModule } from '@wawjs/ngx-prime/accordion';

// The markup below is copied from the PrimeNG Accordion docs. It must compile and behave the same,
// so apps move from PrimeNG to ngx-prime by changing imports only.
@Component({
    imports: [AccordionModule],
    template: `
        <p-accordion [value]="value()" (valueChange)="value.set($any($event))" [multiple]="multiple()" (onOpen)="opened.push($event.index)" (onClose)="closed.push($event.index)">
            <p-accordion-panel value="0">
                <p-accordion-header>Header I</p-accordion-header>
                <p-accordion-content>Content I</p-accordion-content>
            </p-accordion-panel>
            <p-accordion-panel value="1">
                <p-accordion-header>Header II</p-accordion-header>
                <p-accordion-content><input id="field" /></p-accordion-content>
            </p-accordion-panel>
            <p-accordion-panel value="2" [disabled]="true">
                <p-accordion-header>Header III</p-accordion-header>
                <p-accordion-content>Content III</p-accordion-content>
            </p-accordion-panel>
        </p-accordion>
    `
})
class PrimeNgMarkupHost {
    value = signal<string | string[] | undefined>('0');
    multiple = signal(false);
    opened: unknown[] = [];
    closed: unknown[] = [];
}

// The ngx-prime 22.0.0 to 22.0.8 markup, kept compiling for apps that adopted it.
@Component({
    imports: [AccordionModule],
    template: `
        <p-accordion value="0">
            <p-accordion-panel value="0">
                <p-accordion-header [panel]="c0" [disabled]="true">Header I</p-accordion-header>
                <p-accordion-content #c0="ngAccordionPanel">Content I</p-accordion-content>
            </p-accordion-panel>
            <p-accordion-panel value="1">
                <p-accordion-header>Header II</p-accordion-header>
                <p-accordion-content>Content II</p-accordion-content>
            </p-accordion-panel>
            <p-accordion-panel value="2">
                <p-accordion-header [disabled]="true">Header III</p-accordion-header>
                <p-accordion-content>Content III</p-accordion-content>
            </p-accordion-panel>
        </p-accordion>
    `
})
class LegacyMarkupHost {}

async function render<T>(type: new () => T) {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(type);
    await fixture.whenStable();
    const headers = Array.from(fixture.nativeElement.querySelectorAll('p-accordion-header')) as HTMLElement[];
    const expanded = () => headers.map((h) => h.getAttribute('aria-expanded'));
    return { fixture, headers, expanded };
}

function key(el: HTMLElement, code: string) {
    el.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true }));
}

describe('Accordion with PrimeNG markup', () => {
    it('opens the panel named by value', async () => {
        const { expanded } = await render(PrimeNgMarkupHost);
        expect(expanded()).toEqual(['true', 'false', 'false']);
    });

    it('renders the WAI-ARIA accordion pattern', async () => {
        const { fixture, headers } = await render(PrimeNgMarkupHost);
        const contents = Array.from(fixture.nativeElement.querySelectorAll('p-accordion-content')) as HTMLElement[];

        expect(headers[0].getAttribute('role')).toBe('button');
        expect(headers[0].getAttribute('tabindex')).toBe('0');
        expect(headers[2].getAttribute('tabindex')).toBe('-1');
        expect(headers[2].getAttribute('aria-disabled')).toBe('true');
        expect(headers[0].getAttribute('aria-controls')).toBe(contents[0].id);
        expect(contents[0].getAttribute('role')).toBe('region');
        expect(contents[0].getAttribute('aria-labelledby')).toBe(headers[0].id);
    });

    it('keeps one panel open and emits onOpen and onClose on click', async () => {
        const { fixture, headers, expanded } = await render(PrimeNgMarkupHost);

        headers[1].click();
        await fixture.whenStable();

        expect(expanded()).toEqual(['false', 'true', 'false']);
        expect(fixture.componentInstance.value()).toBe('1');
        expect(fixture.componentInstance.opened).toEqual(['1']);
    });

    it('opens several panels when multiple is set', async () => {
        const { fixture, headers, expanded } = await render(PrimeNgMarkupHost);
        fixture.componentInstance.multiple.set(true);
        fixture.componentInstance.value.set(['0']);
        await fixture.whenStable();

        headers[1].click();
        await fixture.whenStable();

        expect(expanded()).toEqual(['true', 'true', 'false']);
    });

    it('does not open a disabled panel', async () => {
        const { fixture, headers, expanded } = await render(PrimeNgMarkupHost);

        headers[2].click();
        await fixture.whenStable();

        expect(expanded()).toEqual(['true', 'false', 'false']);
    });

    it('moves focus with arrow keys, skips disabled panels, and toggles with Enter', async () => {
        const { fixture, headers, expanded } = await render(PrimeNgMarkupHost);
        headers[0].focus();

        key(headers[0], 'ArrowDown');
        expect(document.activeElement).toBe(headers[1]);

        key(headers[1], 'ArrowDown');
        expect(document.activeElement).toBe(headers[0]);

        key(headers[0], 'End');
        expect(document.activeElement).toBe(headers[1]);

        key(headers[1], 'Enter');
        await fixture.whenStable();
        expect(expanded()).toEqual(['false', 'true', 'false']);
    });
    it('emits onOpen and onClose when a header is toggled with the keyboard', async () => {
        const { fixture, headers } = await render(PrimeNgMarkupHost);
        headers[1].focus();

        key(headers[1], 'Enter');
        await fixture.whenStable();

        expect(fixture.componentInstance.opened).toEqual(['1']);
        expect(fixture.componentInstance.closed).toEqual([]);

        key(headers[1], 'Space');
        await fixture.whenStable();

        expect(fixture.componentInstance.closed).toEqual(['1']);
    });

    it('leaves arrow and Home/End keys alone inside panel content', async () => {
        const { fixture } = await render(PrimeNgMarkupHost);
        const input = fixture.nativeElement.querySelector('#field') as HTMLInputElement;

        for (const code of ['ArrowDown', 'ArrowUp', 'Home', 'End']) {
            const event = new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true });
            input.dispatchEvent(event);
            expect(event.defaultPrevented).toBe(false);
        }
    });
});

describe('Accordion with the 22.0.x markup', () => {
    it('still compiles, and disabled on the header disables it', async () => {
        const { headers } = await render(LegacyMarkupHost);
        expect(headers[0].getAttribute('aria-disabled')).toBe('true');
    });

    it('skips headers disabled with [disabled] during keyboard navigation', async () => {
        const { headers } = await render(LegacyMarkupHost);
        headers[1].focus();

        for (const code of ['ArrowDown', 'ArrowUp', 'Home', 'End']) {
            key(headers[1], code);
            expect(document.activeElement).toBe(headers[1]);
        }
    });
});

describe('Accordion with selectOnFocus', () => {
    @Component({
        imports: [AccordionModule],
        template: `
            <p-accordion value="0" [selectOnFocus]="true" (onOpen)="opened.push($event.index)" (onClose)="closed.push($event.index)">
                <p-accordion-panel value="0">
                    <p-accordion-header>Header I</p-accordion-header>
                    <p-accordion-content>Content I</p-accordion-content>
                </p-accordion-panel>
                <p-accordion-panel value="1">
                    <p-accordion-header>Header II</p-accordion-header>
                    <p-accordion-content>Content II</p-accordion-content>
                </p-accordion-panel>
            </p-accordion>
        `
    })
    class SelectOnFocusHost {
        opened: unknown[] = [];
        closed: unknown[] = [];
    }

    async function setup() {
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
        const fixture = TestBed.createComponent(SelectOnFocusHost);
        await fixture.whenStable();
        const headers = Array.from(fixture.nativeElement.querySelectorAll('p-accordion-header')) as HTMLElement[];
        return { fixture, headers };
    }

    it('opens a collapsed header once on a mouse click', async () => {
        const { fixture, headers } = await setup();

        headers[1].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        headers[1].focus();
        headers[1].click();
        await fixture.whenStable();

        expect(headers[1].getAttribute('aria-expanded')).toBe('true');
        expect(fixture.componentInstance.opened).toEqual(['1']);
        expect(fixture.componentInstance.closed).toEqual([]);
    });

    it('opens on keyboard focus and keeps an open header open', async () => {
        const { fixture, headers } = await setup();

        headers[1].focus();
        await fixture.whenStable();
        expect(headers[1].getAttribute('aria-expanded')).toBe('true');

        headers[0].focus();
        headers[1].focus();
        await fixture.whenStable();
        expect(headers[1].getAttribute('aria-expanded')).toBe('true');
        expect(fixture.componentInstance.closed).toEqual([]);
    });

    it('opens on a later keyboard focus after a click on the focused header closed it', async () => {
        const { fixture, headers } = await setup();
        headers[0].focus();
        await fixture.whenStable();

        headers[0].dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        headers[0].click();
        await fixture.whenStable();
        expect(headers[0].getAttribute('aria-expanded')).toBe('false');

        headers[1].focus();
        headers[0].focus();
        await fixture.whenStable();
        expect(headers[0].getAttribute('aria-expanded')).toBe('true');
    });
});
