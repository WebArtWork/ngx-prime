import { Component, inject } from '@angular/core';
import { MessageService } from '@wawjs/ngx-prime/api';
import { ToastModule } from '@wawjs/ngx-prime/toast';
import { query, queryAll, render, settle, waitFor } from '../../testing';

// PrimeNG Toast docs markup.
@Component({
    imports: [ToastModule],
    providers: [MessageService],
    template: `<p-toast />`
})
class Host {
    messageService = inject(MessageService);

    show() {
        this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3000 });
    }
}

describe('Toast with PrimeNG markup', () => {
    it('shows a message added through MessageService and removes it with the close button', async () => {
        const { fixture, el, host } = await render(Host);
        host.show();
        await settle(fixture);
        const alert = query(el, '[role="alert"]');
        expect(alert.textContent).toContain('Info');
        expect(alert.textContent).toContain('Message Content');

        query(el, '.p-toast-close-button').click();
        await waitFor(fixture, () => queryAll(el, '[role="alert"]').length === 0);
    });

    it('clears every message with MessageService.clear', async () => {
        const { fixture, el, host } = await render(Host);
        host.show();
        host.show();
        await settle(fixture);
        expect(queryAll(el, '[role="alert"]').length).toBe(2);
        host.messageService.clear();
        await waitFor(fixture, () => queryAll(el, '[role="alert"]').length === 0);
    });
});
