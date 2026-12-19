import { Component } from '@angular/core';
import { MessageModule } from '@wawjs/ngx-prime/message';
import { query, render } from '../../testing';

// PrimeNG Message docs markup.
@Component({
    imports: [MessageModule],
    template: `
        <p-message>Message Content</p-message>
        <p-message severity="error" id="error">Error Message</p-message>
    `
})
class Host {}

describe('Message with PrimeNG markup', () => {
    it('renders an alert with its content and severity class', async () => {
        const { el } = await render(Host);
        const alerts = el.querySelectorAll('[role="alert"]');
        expect(alerts.length).toBe(2);
        expect(alerts[0].textContent).toContain('Message Content');
        expect(query(el, '#error').className).toContain('p-message-error');
        expect(alerts[0].getAttribute('aria-live')).toBe('polite');
    });
});
