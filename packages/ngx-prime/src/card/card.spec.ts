import { Component } from '@angular/core';
import { CardModule } from '@wawjs/ngx-prime/card';
import { query, render } from '../../testing';

// PrimeNG Card docs markup (advanced).
@Component({
    imports: [CardModule],
    template: `
        <p-card [style]="{ width: '25rem', overflow: 'hidden' }">
            <ng-template #header>
                <img alt="Card" class="w-full" src="/images/card.svg" />
            </ng-template>
            <ng-template #title> Advanced Card </ng-template>
            <ng-template #subtitle> Card subtitle </ng-template>
            <p id="body">Lorem ipsum dolor sit amet.</p>
            <ng-template #footer>
                <button id="save">Save</button>
            </ng-template>
        </p-card>
    `
})
class Host {}

describe('Card with PrimeNG markup', () => {
    it('renders the header, title, subtitle, content and footer', async () => {
        const { el } = await render(Host);
        expect(query(el, '.p-card-header img').getAttribute('alt')).toBe('Card');
        expect(query(el, '.p-card-title').textContent?.trim()).toBe('Advanced Card');
        expect(query(el, '.p-card-subtitle').textContent?.trim()).toBe('Card subtitle');
        expect(query(el, '.p-card-content #body')).toBeTruthy();
        expect(query(el, '.p-card-footer #save')).toBeTruthy();
    });
});
