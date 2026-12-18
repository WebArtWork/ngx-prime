import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToolbarModule } from '@wawjs/ngx-prime/toolbar';

// PrimeNG Toolbar markup with start, center and end templates.
@Component({
    imports: [ToolbarModule],
    template: `
        <p-toolbar>
            <ng-template #start><button id="new">New</button></ng-template>
            <ng-template #center><span id="title">Title</span></ng-template>
            <ng-template #end><button id="save">Save</button></ng-template>
        </p-toolbar>
    `
})
class Host {}

describe('Toolbar with PrimeNG markup', () => {
    it('renders the three template groups in a toolbar, every button reachable with Tab', async () => {
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
        const fixture = TestBed.createComponent(Host);
        await fixture.whenStable();
        const root = fixture.nativeElement.querySelector('p-toolbar') as HTMLElement;

        expect(root.getAttribute('role')).toBe('toolbar');
        expect(root.querySelector('#new')).toBeTruthy();
        expect(root.querySelector('#title')).toBeTruthy();
        expect(root.querySelector('#save')).toBeTruthy();
        // PrimeNG leaves focus order to the buttons themselves: no roving tabindex.
        expect(root.querySelector('#new')?.getAttribute('tabindex')).toBeNull();
        expect(root.querySelector('#save')?.getAttribute('tabindex')).toBeNull();
    });
});
