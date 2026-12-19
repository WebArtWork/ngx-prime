import { Component } from '@angular/core';
import { TooltipModule } from '@wawjs/ngx-prime/tooltip';
import { render, settle, waitFor } from '../../testing';

// PrimeNG Tooltip docs markup.
@Component({
    imports: [TooltipModule],
    template: `<input type="text" pTooltip="Enter your username" tooltipPosition="top" tooltipEvent="focus" placeholder="Focus" />`
})
class Host {}

describe('Tooltip with PrimeNG markup', () => {
    it('shows the tooltip on focus and hides it on blur', async () => {
        const { fixture, el } = await render(Host);
        const input = el.querySelector('input')!;
        input.dispatchEvent(new FocusEvent('focus'));
        await waitFor(fixture, () => !!document.querySelector('[role="tooltip"]'));
        const tooltip = document.querySelector('[role="tooltip"]')!;
        expect(tooltip.textContent).toContain('Enter your username');
        expect(input.getAttribute('aria-describedby')).toBe(tooltip.id);

        input.dispatchEvent(new FocusEvent('blur'));
        await settle(fixture);
        await waitFor(fixture, () => !document.querySelector('[role="tooltip"]'));
        expect(input.hasAttribute('aria-describedby')).toBe(false);
    });
});
