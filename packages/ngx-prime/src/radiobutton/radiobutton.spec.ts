import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButtonModule } from '@wawjs/ngx-prime/radiobutton';
import { queryAll, render, settle } from '../../testing';

// PrimeNG RadioButton docs markup (group).
@Component({
    imports: [RadioButtonModule, FormsModule],
    template: `
        <p-radiobutton name="pizza" value="Cheese" [(ngModel)]="ingredient" inputId="ingredient1" />
        <p-radiobutton name="pizza" value="Mushroom" [(ngModel)]="ingredient" inputId="ingredient2" />
        <p-radiobutton name="pizza" value="Pepper" [(ngModel)]="ingredient" inputId="ingredient3" />
    `
})
class Host {
    ingredient: string | undefined = 'Mushroom';
}

describe('RadioButton with PrimeNG markup', () => {
    it('renders radio inputs and checks the bound value', async () => {
        const { el } = await render(Host);
        const inputs = queryAll<HTMLInputElement>(el, 'input');
        expect(inputs.map((i) => i.type)).toEqual(['radio', 'radio', 'radio']);
        expect(inputs.map((i) => i.id)).toEqual(['ingredient1', 'ingredient2', 'ingredient3']);
        expect(inputs.map((i) => i.checked)).toEqual([false, true, false]);
    });

    it('selects a value on click', async () => {
        const { fixture, el, host } = await render(Host);
        queryAll<HTMLInputElement>(el, 'input')[2].click();
        await settle(fixture);
        expect(host.ingredient).toBe('Pepper');
    });
});
