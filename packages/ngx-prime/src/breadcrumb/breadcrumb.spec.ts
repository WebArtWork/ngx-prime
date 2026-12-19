import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { MenuItem } from '@wawjs/ngx-prime/api';
import { BreadcrumbModule } from '@wawjs/ngx-prime/breadcrumb';
import { query, queryAll, render } from '../../testing';

// PrimeNG Breadcrumb docs markup.
@Component({
    imports: [BreadcrumbModule],
    template: `<p-breadcrumb [model]="items" [home]="home" />`
})
class Host {
    items: MenuItem[] = [{ label: 'Electronics' }, { label: 'Computer' }, { label: 'Accessories' }];
    home: MenuItem = { icon: 'pi pi-home', routerLink: '/' };
}

describe('Breadcrumb with PrimeNG markup', () => {
    it('renders a labelled navigation with the home link and every item', async () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] });
        const { el } = await render(Host);
        const nav = query(el, 'nav');
        expect(nav.getAttribute('aria-label')).toBe('Breadcrumb');
        expect(queryAll(nav, '.p-breadcrumb-item-label').map((l) => l.textContent?.trim())).toEqual(['Electronics', 'Computer', 'Accessories']);
        expect(queryAll(nav, '.p-breadcrumb-separator').length).toBe(3);
        expect(query(nav, '.p-breadcrumb-home-item')).toBeTruthy();
    });
});
