import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { StepperModule } from '@wawjs/ngx-prime/stepper';

// A horizontal stepper whose steps sit in p-step-item without a p-step-panel inside.
@Component({
    imports: [StepperModule],
    template: `
        <p-stepper [(value)]="value">
            <p-step-list>
                <p-step-item [value]="1"><p-step>Personal</p-step></p-step-item>
                <p-step-item [value]="2"><p-step>Payment</p-step></p-step-item>
            </p-step-list>
            <p-step-panels>
                <p-step-panel [value]="1">One</p-step-panel>
                <p-step-panel [value]="2">Two</p-step-panel>
            </p-step-panels>
        </p-stepper>
    `
})
class StepItemHost {
    value = signal<number | undefined>(1);
}

// The PrimeNG horizontal stepper markup.
@Component({
    imports: [StepperModule],
    template: `
        <p-stepper [(value)]="value">
            <p-step-list>
                <p-step [value]="1">Personal</p-step>
                <p-step [value]="2">Payment</p-step>
            </p-step-list>
            <p-step-panels>
                <p-step-panel [value]="1">One</p-step-panel>
                <p-step-panel [value]="2">Two</p-step-panel>
            </p-step-panels>
        </p-stepper>
    `
})
class PrimeNgHost {
    value = signal<number | undefined>(1);
}

async function render<T>(type: new () => T) {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(type);
    await fixture.whenStable();
    const buttons = Array.from(fixture.nativeElement.querySelectorAll('p-step button')) as HTMLButtonElement[];
    return { fixture, buttons };
}

describe('Stepper', () => {
    it('changes the step on click with PrimeNG markup', async () => {
        const { fixture, buttons } = await render(PrimeNgHost);
        buttons[1].click();
        await fixture.whenStable();
        expect(fixture.componentInstance.value()).toBe(2);
        expect(buttons[1].getAttribute('aria-selected') ?? buttons[1].closest('p-step')?.getAttribute('data-p-active')).toBe('true');
    });

    it('accepts p-step-item without a p-step-panel inside', async () => {
        const { fixture, buttons } = await render(StepItemHost);
        expect(buttons.length).toBe(2);
        buttons[1].click();
        await fixture.whenStable();
        expect(fixture.componentInstance.value()).toBe(2);
    });
});
