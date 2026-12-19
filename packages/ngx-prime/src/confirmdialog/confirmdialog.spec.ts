import { Component, inject } from '@angular/core';
import { ConfirmationService } from '@wawjs/ngx-prime/api';
import { ConfirmDialogModule } from '@wawjs/ngx-prime/confirmdialog';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG ConfirmDialog docs markup.
@Component({
    imports: [ConfirmDialogModule],
    providers: [ConfirmationService],
    template: `<p-confirmdialog />`
})
class Host {
    confirmationService = inject(ConfirmationService);
    result: string | undefined;

    confirm() {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to proceed?',
            header: 'Confirmation',
            accept: () => (this.result = 'accepted'),
            reject: () => (this.result = 'rejected')
        });
    }
}

describe('ConfirmDialog with PrimeNG markup', () => {
    it('shows an alert dialog with the message and runs accept', async () => {
        const { fixture, host } = await render(Host);
        host.confirm();
        await settle(fixture);
        const dialog = query(document.body, '.p-confirmdialog');
        expect(dialog.textContent).toContain('Confirmation');
        expect(dialog.textContent).toContain('Are you sure that you want to proceed?');

        const buttons = queryAll<HTMLButtonElement>(dialog, '.p-confirmdialog-accept-button, .p-confirmdialog-reject-button');
        expect(buttons.length).toBe(2);
        query(dialog, '.p-confirmdialog-accept-button').click();
        await settle(fixture);
        expect(host.result).toBe('accepted');
    });

    it('runs reject with the reject button', async () => {
        const { fixture, host } = await render(Host);
        host.confirm();
        await settle(fixture);
        query(document.body, '.p-confirmdialog-reject-button').click();
        await settle(fixture);
        expect(host.result).toBe('rejected');
    });
});
