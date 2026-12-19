import { Component } from '@angular/core';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { ButtonGroupModule } from '@wawjs/ngx-prime/buttongroup';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Button and ButtonGroup docs markup.
@Component({
    imports: [ButtonModule, ButtonGroupModule],
    template: `
        <p-button label="Submit" (onClick)="clicks = clicks + 1" class="submit" />
        <p-button icon="pi pi-check" ariaLabel="Confirm" class="icon" />
        <p-button label="Loading" [loading]="true" class="loading" />
        <p-button label="Off" [disabled]="true" class="off" />
        <button pButton type="button" label="Directive" class="directive"></button>
        <p-buttongroup>
            <p-button label="Save" />
            <p-button label="Delete" />
        </p-buttongroup>
    `
})
class Host {
    clicks = 0;
}

describe('Button with PrimeNG markup', () => {
    it('renders a native button with the label and emits onClick', async () => {
        const { fixture, el, host } = await render(Host);
        const button = query<HTMLButtonElement>(el, 'p-button.submit button');
        expect(button.type).toBe('button');
        expect(button.textContent?.trim()).toBe('Submit');
        button.click();
        await settle(fixture);
        expect(host.clicks).toBe(1);
    });

    it('labels an icon-only button and disables loading and disabled buttons', async () => {
        const { el } = await render(Host);
        expect(query(el, 'p-button.icon button').getAttribute('aria-label')).toBe('Confirm');
        expect(query<HTMLButtonElement>(el, 'p-button.loading button').disabled).toBe(true);
        expect(query<HTMLButtonElement>(el, 'p-button.off button').disabled).toBe(true);
    });

    it('styles a native button with pButton and groups buttons', async () => {
        const { el } = await render(Host);
        expect(query(el, 'button.directive').className).toContain('p-button');
        const group = query(el, 'p-buttongroup [role="group"], p-buttongroup[role="group"]');
        expect(group.getAttribute('role')).toBe('group');
        expect(queryAll(group, 'button').map((b) => b.textContent?.trim())).toEqual(['Save', 'Delete']);
    });
});
