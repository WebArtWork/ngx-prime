import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';
import type { MenuItem, TreeNode } from '@wawjs/ngx-prime/api';
import { ConfirmationService, MessageService } from '@wawjs/ngx-prime/api';
import { AutoCompleteModule } from '@wawjs/ngx-prime/autocomplete';
import { BlockUIModule } from '@wawjs/ngx-prime/blockui';
import { BreadcrumbModule } from '@wawjs/ngx-prime/breadcrumb';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { ConfirmDialogModule } from '@wawjs/ngx-prime/confirmdialog';
import { ConfirmPopupModule } from '@wawjs/ngx-prime/confirmpopup';
import { DatePickerModule } from '@wawjs/ngx-prime/datepicker';
import { InputOtpModule } from '@wawjs/ngx-prime/inputotp';
import { MenubarModule } from '@wawjs/ngx-prime/menubar';
import { MultiSelectModule } from '@wawjs/ngx-prime/multiselect';
import { PanelMenuModule } from '@wawjs/ngx-prime/panelmenu';
import { SelectModule } from '@wawjs/ngx-prime/select';
import { TabsModule } from '@wawjs/ngx-prime/tabs';
import { ToastModule } from '@wawjs/ngx-prime/toast';
import { SharedModule } from '@wawjs/ngx-prime/api';
import { TreeModule } from '@wawjs/ngx-prime/tree';
import { key, query, queryAll, render, settle, type, waitFor } from '../testing';

// Bugs fixed by open PrimeNG pull requests (github.com/primefaces/primeng/pull/<n>), ported to ngx-prime.

@Component({
    imports: [MenubarModule],
    template: `<p-menubar [model]="items" />`
})
class MenubarHost {
    items: MenuItem[] = [{ label: 'Home' }, { label: 'Hidden', visible: false }, { label: 'Projects' }];
}

@Component({
    imports: [AutoCompleteModule, FormsModule],
    template: `
        <form (submit)="$event.preventDefault()">
            <p-autocomplete [(ngModel)]="tags" [multiple]="true" [typeahead]="false" name="tags" class="tags" />
            <p-autocomplete [(ngModel)]="code" [suggestions]="countries" optionLabel="name" optionValue="code" name="code" class="country" />
        </form>
    `
})
class AutoCompleteHost {
    tags: string[] = [];
    code = 'CA';
    countries = [{ name: 'Canada', code: 'CA' }];
}

@Component({
    imports: [InputOtpModule, FormsModule],
    template: `<p-inputotp [(ngModel)]="value" [integerOnly]="true" />`
})
class InputOtpHost {
    value: string | undefined;
}

@Component({
    imports: [TabsModule],
    template: `
        <p-tabs value="0">
            <p-tablist>
                <p-tab value="0">Header I</p-tab>
                <p-tab value="1">Header II</p-tab>
            </p-tablist>
        </p-tabs>
    `
})
class TabsHost {}

@Component({
    imports: [BreadcrumbModule],
    template: `<p-breadcrumb [model]="items" [home]="home" />`
})
class BreadcrumbHost {
    items: MenuItem[] = [{ label: 'Electronics' }, { label: 'Computer' }];
    home: MenuItem = { icon: 'pi pi-home' };
}

@Component({
    imports: [ToastModule],
    providers: [MessageService],
    template: `<p-toast />`
})
class ToastHost {
    messageService = inject(MessageService);
}

@Component({
    imports: [BlockUIModule],
    template: `<p-blockui [blocked]="false"><i class="pi pi-lock"></i></p-blockui>`
})
class BlockUIHost {}

@Component({
    imports: [PanelMenuModule],
    template: `<p-panelmenu [model]="items" />`
})
class PanelMenuHost {
    items: MenuItem[] = [
        { label: 'Home', routerLink: '/' },
        {
            label: 'Files',
            items: [
                { label: 'Inbox', badge: '5' },
                { label: 'Docs', routerLink: '/docs', badge: '2' }
            ]
        }
    ];
}

@Component({
    imports: [ConfirmDialogModule, ButtonModule],
    providers: [ConfirmationService],
    template: `
        <p-confirmdialog>
            <ng-template #footer><span></span></ng-template>
        </p-confirmdialog>
    `
})
class ConfirmDialogTemplateHost {
    confirmationService = inject(ConfirmationService);
}

@Component({
    imports: [ConfirmPopupModule, ButtonModule],
    providers: [ConfirmationService],
    template: `
        <p-confirmpopup />
        <button id="target" type="button">Delete</button>
    `
})
class ConfirmPopupHost {
    confirmationService = inject(ConfirmationService);
}

@Component({
    imports: [MultiSelectModule, FormsModule],
    template: `<p-multiselect [options]="cities" [(ngModel)]="selected" optionLabel="name" [filter]="true" [filterFields]="['code']" />`
})
class MultiSelectHost {
    selected: unknown[] = [];
    cities = [
        { name: 'New York', code: 'NY' },
        { name: 'Rome', code: 'RM' }
    ];
}

@Component({
    imports: [SelectModule, FormsModule],
    template: `<p-select [options]="cities" [(ngModel)]="city" optionLabel="name" [showClear]="true" placeholder="Select a City" />`
})
class SelectHost {
    cities = [{ name: 'Rome', code: 'RM' }];
    city = this.cities[0];
}

@Component({
    imports: [TreeModule, SharedModule],
    template: `
        <p-tree [value]="nodes" selectionMode="single" [(selection)]="selected" [pt]="{ nodeLabel: { class: 'my-label' } }">
            <ng-template let-node pTemplate="default">
                <span>{{ node.label }}</span>
                <input class="edit" />
            </ng-template>
        </p-tree>
    `
})
class TreeHost {
    selected: TreeNode | null = null;
    nodes: TreeNode[] = [
        {
            key: '0',
            label: 'Documents',
            expanded: true,
            children: [{ key: '0-0', label: 'Work', expanded: true, children: [{ key: '0-0-0', label: 'Expenses.doc' }] }]
        }
    ];
}

@Component({
    imports: [DatePickerModule, FormsModule],
    template: `<p-datepicker [(ngModel)]="date" [inline]="true" />`
})
class DatePickerHost {
    date = new Date(2026, 0, 15);
}

describe('Fixes ported from open PrimeNG pull requests', () => {
    it('#19216 Menubar: arrow keys skip a hidden item', async () => {
        const { fixture, el } = await render(MenubarHost);
        const root = query(el, '[role="menubar"]');
        root.dispatchEvent(new FocusEvent('focus'));
        await settle(fixture);
        key(root, 'ArrowRight');
        await settle(fixture);
        const focused = query(el, '[data-p-focused="true"]');
        expect(focused.textContent).toContain('Projects');
    });

    it('#18896 AutoComplete multiple: Enter adds a chip without submitting the form', async () => {
        const { fixture, el, host } = await render(AutoCompleteHost);
        const input = query<HTMLInputElement>(el, '.tags input');
        type(input, 'angular');
        await settle(fixture);
        const event = key(input, 'Enter');
        await settle(fixture);
        expect(event.defaultPrevented).toBe(true);
        expect(host.tags).toEqual(['angular']);
    });

    it('#19483 #19184 AutoComplete: a value written through optionValue shows its label', async () => {
        const { el } = await render(AutoCompleteHost);
        expect(query<HTMLInputElement>(el, '.country input').value).toBe('Canada');
    });

    it('#19073 InputOtp with integerOnly: Tab moves focus out', async () => {
        const { el } = await render(InputOtpHost);
        expect(key(query(el, 'input'), 'Tab').defaultPrevented).toBe(false);
    });

    it('#19628 Tabs: keys a tab does not handle keep bubbling', async () => {
        const { el } = await render(TabsHost);
        const tab = query(el, '[role="tab"]');
        let reached = 0;
        el.addEventListener('keydown', () => reached++);
        key(tab, 'Escape');
        expect(reached).toBe(1);
        key(tab, 'ArrowRight');
        expect(reached).toBe(1);
    });

    it('#19568 Breadcrumb: separators are hidden from screen readers', async () => {
        const { el } = await render(BreadcrumbHost);
        const separators = queryAll(el, '.p-breadcrumb-separator');
        expect(separators.length).toBe(2);
        separators.forEach((s) => expect(s.getAttribute('aria-hidden')).toBe('true'));
    });

    it('#19478 #19413 Toast: a message added after clear() stays visible', async () => {
        const { fixture, el, host } = await render(ToastHost);
        host.messageService.add({ severity: 'info', summary: 'First', life: 10000 });
        await waitFor(fixture, () => el.textContent!.includes('First'));
        host.messageService.clear();
        await settle(fixture);
        host.messageService.add({ severity: 'info', summary: 'Second', sticky: true });
        await waitFor(fixture, () => el.textContent!.includes('Second'));
        await settle(fixture);
        expect(el.textContent).toContain('Second');
    });

    it('#19478 Toast: clear() then add() in the same callback replaces the messages', async () => {
        const { fixture, el, host } = await render(ToastHost);
        host.messageService.add({ severity: 'info', summary: 'Old', sticky: true });
        await waitFor(fixture, () => el.textContent!.includes('Old'));
        host.messageService.clear();
        host.messageService.add({ severity: 'info', summary: 'New', sticky: true });
        await waitFor(fixture, () => !el.textContent!.includes('Old'));
        await settle(fixture);
        expect(el.textContent).toContain('New');
    });

    it('#19552 #19439 BlockUI: content stays hidden while not blocked', async () => {
        const { el } = await render(BlockUIHost);
        expect(query(el, 'p-blockui').style.display).toBe('none');
    });

    it('#18929 #19140 PanelMenu: sub-item badges render; a header without items has no aria-controls', async () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] });
        const { fixture, el } = await render(PanelMenuHost);
        const headers = queryAll(el, '.p-panelmenu-header');
        expect(headers[0].getAttribute('aria-controls')).toBeNull();
        expect(headers[1].getAttribute('aria-controls')).toBeTruthy();
        query(headers[1], '.p-panelmenu-header-content').click();
        await settle(fixture);
        expect(queryAll(el, '.p-menuitem-badge').map((b) => b.textContent?.trim())).toEqual(['5', '2']);
    });

    it('#18911 ConfirmDialog: a footer template replaces the default buttons', async () => {
        const { fixture, host } = await render(ConfirmDialogTemplateHost);
        host.confirmationService.confirm({ message: 'Are you sure?', header: 'Confirm' });
        await waitFor(fixture, () => !!document.querySelector('.p-confirmdialog'));
        expect(document.querySelector('.p-confirmdialog-accept-button')).toBeNull();
    });

    it('#19547 ConfirmPopup: labels come from acceptButtonProps and rejectButtonProps', async () => {
        const { fixture, el, host } = await render(ConfirmPopupHost);
        host.confirmationService.confirm({
            target: query(el, '#target'),
            message: 'Sure?',
            acceptButtonProps: { label: 'Save' },
            rejectButtonProps: { label: 'Cancel' }
        });
        await waitFor(fixture, () => !!document.querySelector('.p-confirmpopup'));
        const text = document.querySelector('.p-confirmpopup')!.textContent;
        expect(text).toContain('Save');
        expect(text).toContain('Cancel');
    });

    it('#19341 MultiSelect: filterFields decides what the filter matches', async () => {
        const { fixture, el } = await render(MultiSelectHost);
        query(el, '.p-multiselect-label-container').click();
        await waitFor(fixture, () => !!document.querySelector('.p-multiselect-filter'));
        type(document.querySelector<HTMLInputElement>('.p-multiselect-filter')!, 'NY');
        await settle(fixture);
        const options = () => Array.from(document.querySelectorAll('.p-multiselect-option')).map((o) => o.textContent?.trim());
        expect(options()).toEqual(['New York']);
        type(document.querySelector<HTMLInputElement>('.p-multiselect-filter')!, 'York');
        await settle(fixture);
        expect(options()).toEqual([]);
    });

    it('#19410 Select: clear and dropdown icons are hidden from screen readers', async () => {
        const { el } = await render(SelectHost);
        expect(query(el, '.p-select-clear-icon').getAttribute('aria-hidden')).toBe('true');
        expect(query(el, '.p-select-dropdown-icon').getAttribute('aria-hidden')).toBe('true');
    });

    it('#19489 Tree: Space typed in a field inside a node does not select it', async () => {
        const { fixture, el, host } = await render(TreeHost);
        const input = query(el, '.edit');
        const event = key(input, 'Space', { key: ' ' });
        await settle(fixture);
        expect(host.selected).toBeNull();
        expect(event.defaultPrevented).toBe(false);
    });

    it('#19375 Tree: pass-through options reach nested nodes', async () => {
        const { el } = await render(TreeHost);
        const labels = queryAll(el, '.p-tree-node-label');
        expect(labels.length).toBe(3);
        labels.forEach((l) => expect(l.className).toContain('my-label'));
    });

    it('#19379 DatePicker: data-date uses the calendar month', async () => {
        const { el } = await render(DatePickerHost);
        expect(el.querySelector('[data-date="2026-1-15"]')).toBeTruthy();
    });
});
