import { Component, inject } from '@angular/core';
import { ConfirmationService } from '@wawjs/ngx-prime/api';
import { ConfirmPopupModule } from '@wawjs/ngx-prime/confirmpopup';
import { query, render, settle } from '../../testing';

// PrimeNG ConfirmPopup docs markup.
@Component({
    imports: [ConfirmPopupModule],
    providers: [ConfirmationService],
    template: `
        <p-confirmpopup />
        <button id="save" (click)="confirm($event)">Save</button>
    `
})
class Host {
    confirmationService = inject(ConfirmationService);
    result: string | undefined;

    confirm(event: Event) {
        this.confirmationService.confirm({
            target: event.target as EventTarget,
            message: 'Are you sure you want to proceed?',
            accept: () => (this.result = 'accepted'),
            reject: () => (this.result = 'rejected')
        });
    }
}

describe('ConfirmPopup with PrimeNG markup', () => {
    it('shows an alert dialog next to the target and runs accept', async () => {
        const { fixture, el, host } = await render(Host);
        query(el, '#save').click();
        await settle(fixture);
        const popup = query(document.body, '[role="alertdialog"]');
        expect(popup.textContent).toContain('Are you sure you want to proceed?');

        query(popup, '.p-confirmpopup-accept-button button, button.p-confirmpopup-accept-button').click();
        await settle(fixture);
        expect(host.result).toBe('accepted');
    });
});
