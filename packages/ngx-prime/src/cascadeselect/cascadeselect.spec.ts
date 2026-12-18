import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { CascadeSelectModule } from '@wawjs/ngx-prime/cascadeselect';

interface City {
    cname: string;
    code: string;
}

// The PrimeNG CascadeSelect docs markup: countries hold states, states hold cities.
@Component({
    imports: [CascadeSelectModule, FormsModule],
    template: `<p-cascadeselect [(ngModel)]="selectedCity" [options]="countries" optionLabel="cname" optionGroupLabel="name" [optionGroupChildren]="['states', 'cities']" placeholder="Select a City" />`
})
class Host {
    selectedCity: City | undefined;
    countries = [
        {
            name: 'Australia',
            code: 'AU',
            states: [
                {
                    name: 'New South Wales',
                    cities: [
                        { cname: 'Sydney', code: 'A-SY' },
                        { cname: 'Newcastle', code: 'A-NE' }
                    ]
                },
                { name: 'Queensland', cities: [{ cname: 'Brisbane', code: 'A-BR' }] }
            ]
        },
        {
            name: 'Canada',
            code: 'CA',
            states: [{ name: 'Ontario', cities: [{ cname: 'Toronto', code: 'C-TO' }] }]
        }
    ];
}

async function render(selectedCity?: City) {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.selectedCity = selectedCity;
    await fixture.whenStable();
    return fixture;
}

describe('CascadeSelect with PrimeNG markup', () => {
    it('renders a combobox with the placeholder', async () => {
        const fixture = await render();
        const combobox = fixture.nativeElement.querySelector('[role="combobox"]') as HTMLElement;
        expect(combobox).toBeTruthy();
        expect(combobox.getAttribute('aria-expanded')).toBe('false');
        expect(fixture.nativeElement.textContent).toContain('Select a City');
    });

    it('treats the levels named by optionGroupChildren as groups', async () => {
        const fixture = await render();
        const select = fixture.debugElement.children[0].componentInstance;
        const [australia] = fixture.componentInstance.countries;

        expect(select.isOptionGroup(australia, 0)).toBe(true);
        expect(select.isOptionGroup(australia.states[0], 1)).toBe(true);
        expect(select.isOptionGroup(australia.states[0].cities[0], 2)).toBe(false);
        expect(select.getOptionGroupChildren(australia, 0)).toBe(australia.states);
    });

    it('shows the label of the value set through ngModel', async () => {
        const fixture = await render({ cname: 'Toronto', code: 'C-TO' });
        await fixture.whenStable();
        expect(fixture.nativeElement.textContent).toContain('Toronto');
    });
});
