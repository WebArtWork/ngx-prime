import { Component, inject } from '@angular/core';
import { DialogService, DynamicDialogModule, DynamicDialogRef } from '@wawjs/ngx-prime/dynamicdialog';
import { query, render, settle, waitFor } from '../../testing';

@Component({
    template: `<button id="pick" (click)="ref.close('picked')">Pick</button>`
})
class ProductList {
    ref = inject(DynamicDialogRef);
}

// PrimeNG DynamicDialog docs usage.
@Component({
    imports: [DynamicDialogModule],
    providers: [DialogService],
    template: ``
})
class Host {
    dialogService = inject(DialogService);
    result: unknown;

    show() {
        const ref = this.dialogService.open(ProductList, { header: 'Select a Product', modal: true });
        ref?.onClose.subscribe((value) => (this.result = value));
    }
}

describe('DynamicDialog with PrimeNG usage', () => {
    it('opens a component in a dialog and returns its result on close', async () => {
        const { fixture, host } = await render(Host);
        host.show();
        await waitFor(fixture, () => !!document.querySelector('#pick'));
        const dialog = query(document.body, '[role="dialog"]');
        expect(dialog.textContent).toContain('Select a Product');

        query(dialog, '#pick').click();
        await settle(fixture);
        expect(host.result).toBe('picked');
    });
});
