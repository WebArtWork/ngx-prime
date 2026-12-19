import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { StepsModule } from '@wawjs/ngx-prime/steps';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Steps markup.
@Component({
    imports: [StepsModule],
    template: `<p-steps [model]="items" [readonly]="false" [(activeIndex)]="active" />`
})
class Host {
    active = 0;
    items: MenuItem[] = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Confirmation' }];
}

describe('Steps with PrimeNG markup', () => {
    it('renders the steps with the active one marked and moves on click', async () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] });
        const { fixture, el, host } = await render(Host);
        const steps = queryAll(el, '.p-steps-item');
        expect(steps.map((s) => s.textContent?.replace(/\s+/g, ''))).toEqual(['1Personal', '2Seat', '3Confirmation']);
        expect(query(steps[0], '[aria-current]').getAttribute('aria-current')).toBe('step');

        query(steps[2], 'a').click();
        await settle(fixture);
        expect(host.active).toBe(2);
    });
});
