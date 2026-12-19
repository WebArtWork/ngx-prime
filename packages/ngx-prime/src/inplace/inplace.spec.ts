import { Component } from '@angular/core';
import { InplaceModule } from '@wawjs/ngx-prime/inplace';
import { key, query, render, settle } from '../../testing';

// PrimeNG Inplace docs markup.
@Component({
    imports: [InplaceModule],
    template: `
        <p-inplace>
            <ng-template #display>
                <span>View Content</span>
            </ng-template>
            <ng-template #content>
                <p id="content" class="m-0">Lorem ipsum dolor sit amet.</p>
            </ng-template>
        </p-inplace>
    `
})
class Host {}

describe('Inplace with PrimeNG markup', () => {
    it('shows the display as a button and the content after a click', async () => {
        const { fixture, el } = await render(Host);
        const display = query(el, '.p-inplace-display');
        expect(display.getAttribute('role')).toBe('button');
        expect(display.getAttribute('tabindex')).toBe('0');
        expect(el.querySelector('#content')).toBeNull();

        display.click();
        await settle(fixture);
        expect(query(el, '#content')).toBeTruthy();
    });

    it('activates with Enter', async () => {
        const { fixture, el } = await render(Host);
        key(query(el, '.p-inplace-display'), 'Enter');
        await settle(fixture);
        expect(query(el, '#content')).toBeTruthy();
    });
});
