import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from '@wawjs/ngx-prime/datepicker';

// The PrimeNG DatePicker docs markup.
@Component({
    imports: [DatePickerModule, FormsModule],
    template: `<p-datepicker [(ngModel)]="date" placeholder="Pick a date" />`
})
class Host {
    date: Date | undefined;
}

async function render(date?: Date) {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.date = date;
    await fixture.whenStable();
    await fixture.whenStable();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    return { fixture, input };
}

describe('DatePicker with PrimeNG markup', () => {
    it('renders a combobox input with the placeholder', async () => {
        const { input } = await render();
        expect(input.getAttribute('role')).toBe('combobox');
        expect(input.getAttribute('placeholder')).toBe('Pick a date');
        expect(input.getAttribute('aria-expanded')).toBe('false');
    });

    it('shows a date from ngModel in the default mm/dd/yy format', async () => {
        const { input } = await render(new Date(2026, 11, 19));
        expect(input.value).toBe('12/19/2026');
    });
});
