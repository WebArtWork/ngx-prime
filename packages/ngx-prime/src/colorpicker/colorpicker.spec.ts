import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ColorPickerModule } from '@wawjs/ngx-prime/colorpicker';
import { query, render } from '../../testing';

// PrimeNG ColorPicker docs markup.
@Component({
    imports: [ColorPickerModule, FormsModule],
    template: `<p-colorpicker [(ngModel)]="color" />`
})
class Host {
    color: string | undefined;
}

describe('ColorPicker with PrimeNG markup', () => {
    it('renders a readonly preview input colored with the bound value', async () => {
        const { el } = await render(Host, (h) => (h.color = '#6466f1'));
        const input = query<HTMLInputElement>(el, 'input');
        expect(input.readOnly).toBe(true);
        expect(input.style.backgroundColor).toBe('rgb(100, 102, 241)');
    });
});
