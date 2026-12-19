import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from '@wawjs/ngx-prime/inputtext';
import { TextareaModule } from '@wawjs/ngx-prime/textarea';
import { query, render, settle, type } from '../../testing';

// PrimeNG InputText and Textarea docs markup.
@Component({
    imports: [InputTextModule, TextareaModule, FormsModule],
    template: `
        <input type="text" pInputText [(ngModel)]="value" />
        <input type="text" pInputText pSize="small" placeholder="Small" class="small" />
        <input type="text" pInputText [disabled]="true" class="off" />
        <textarea rows="5" cols="30" pTextarea [(ngModel)]="text"></textarea>
    `
})
class Host {
    value: string | undefined;
    text = '';
}

describe('InputText and Textarea with PrimeNG markup', () => {
    it('style the native controls and keep two-way binding', async () => {
        const { fixture, el, host } = await render(Host);
        const input = query<HTMLInputElement>(el, 'input');
        expect(input.className).toContain('p-inputtext');
        type(input, 'Amy');
        await settle(fixture);
        expect(host.value).toBe('Amy');
        expect(input.className).toContain('p-filled');

        expect(query(el, 'input.small').className).toContain('p-inputtext-sm');
        expect(query<HTMLInputElement>(el, 'input.off').disabled).toBe(true);

        const textarea = query<HTMLTextAreaElement>(el, 'textarea');
        expect(textarea.className).toContain('p-textarea');
        type(textarea, 'Hello');
        await settle(fixture);
        expect(host.text).toBe('Hello');
    });
});
