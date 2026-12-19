import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { InputMaskModule } from '@wawjs/ngx-prime/inputmask';

// The PrimeNG InputMask docs markup.
@Component({
    imports: [InputMaskModule, FormsModule],
    template: `<p-inputmask mask="99-999999" [(ngModel)]="value" placeholder="99-999999" />`
})
class Host {
    value: string | undefined;
}

async function render(value?: string) {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.value = value;
    await fixture.whenStable();
    await fixture.whenStable();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    return { fixture, input };
}

describe('InputMask with PrimeNG markup', () => {
    it('renders one input with the placeholder', async () => {
        const { input } = await render();
        expect(input).toBeTruthy();
        expect(input.getAttribute('placeholder')).toBe('99-999999');
    });

    it('shows a value from ngModel in the mask format', async () => {
        const { input } = await render('12-345678');
        expect(input.value).toBe('12-345678');
    });
});
