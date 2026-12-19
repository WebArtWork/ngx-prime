import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtpModule } from '@wawjs/ngx-prime/inputotp';
import { queryAll, render, type, settle } from '../../testing';

// PrimeNG InputOtp docs markup.
@Component({
    imports: [InputOtpModule, FormsModule],
    template: `<p-inputotp [(ngModel)]="value" />`
})
class Host {
    value: string | undefined;
}

describe('InputOtp with PrimeNG markup', () => {
    it('renders four inputs by default', async () => {
        const { el } = await render(Host);
        expect(queryAll(el, 'input').length).toBe(4);
    });

    it('fills the inputs from ngModel', async () => {
        const { el } = await render(Host, (h) => (h.value = '1234'));
        expect(queryAll<HTMLInputElement>(el, 'input').map((i) => i.value)).toEqual(['1', '2', '3', '4']);
    });

    it('writes typed characters to the model', async () => {
        const { fixture, el, host } = await render(Host);
        const inputs = queryAll<HTMLInputElement>(el, 'input');
        type(inputs[0], '7');
        await settle(fixture);
        expect(host.value).toBe('7');
    });
});
