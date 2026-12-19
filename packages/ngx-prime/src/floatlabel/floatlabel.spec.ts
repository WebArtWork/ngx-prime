import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FloatLabelModule } from '@wawjs/ngx-prime/floatlabel';
import { IftaLabelModule } from '@wawjs/ngx-prime/iftalabel';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { query, render } from '../../testing';

// PrimeNG FloatLabel and IftaLabel docs markup.
@Component({
    imports: [FloatLabelModule, IftaLabelModule, InputTextModule, FormsModule],
    template: `
        <p-floatlabel>
            <input id="username" pInputText [(ngModel)]="value" autocomplete="off" />
            <label for="username">Username</label>
        </p-floatlabel>
        <p-iftalabel>
            <input pInputText id="email" [(ngModel)]="value" autocomplete="off" />
            <label for="email">Email</label>
        </p-iftalabel>
    `
})
class Host {
    value: string | undefined;
}

describe('FloatLabel and IftaLabel with PrimeNG markup', () => {
    it('keep the label tied to its input', async () => {
        const { el } = await render(Host);
        expect(query(el, 'p-floatlabel').className).toContain('p-floatlabel');
        expect(query(el, 'p-floatlabel label').getAttribute('for')).toBe(query(el, 'p-floatlabel input').id);
        expect(query(el, 'p-iftalabel').className).toContain('p-iftalabel');
        expect(query(el, 'p-iftalabel label').getAttribute('for')).toBe(query(el, 'p-iftalabel input').id);
    });
});
