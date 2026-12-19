import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingModule } from '@wawjs/ngx-prime/rating';
import { queryAll, render, settle } from '../../testing';

// PrimeNG Rating docs markup.
@Component({
    imports: [RatingModule, FormsModule],
    template: `<p-rating [(ngModel)]="value" />`
})
class Host {
    value: number | undefined;
}

describe('Rating with PrimeNG markup', () => {
    it('renders five radio options', async () => {
        const { el } = await render(Host);
        expect(queryAll(el, 'input[type="radio"]').length).toBe(5);
    });

    it('sets the value when an option is clicked', async () => {
        const { fixture, el, host } = await render(Host);
        queryAll(el, '.p-rating-option')[2].click();
        await settle(fixture);
        expect(host.value).toBe(3);
    });

    it('marks the options up to the bound value as active', async () => {
        const { el } = await render(Host, (h) => (h.value = 2));
        expect(queryAll(el, '.p-rating-option-active').length).toBe(2);
    });
});
