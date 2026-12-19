import { Component } from '@angular/core';
import { AutoFocusModule } from '@wawjs/ngx-prime/autofocus';
import { FocusTrapModule } from '@wawjs/ngx-prime/focustrap';
import { query, render, waitFor } from '../../testing';

// PrimeNG AutoFocus and FocusTrap docs markup.
@Component({
    imports: [AutoFocusModule, FocusTrapModule],
    template: `
        <div pFocusTrap class="trap">
            <input type="text" [pAutoFocus]="true" id="first" />
            <button type="button" id="last">Save</button>
        </div>
    `
})
class Host {}

describe('AutoFocus and FocusTrap with PrimeNG markup', () => {
    it('focuses the marked input and keeps Tab inside the trap', async () => {
        const { fixture, el } = await render(Host);
        await waitFor(fixture, () => document.activeElement?.id === 'first');
        const trap = query(el, '.trap');
        // FocusTrap adds hidden sentinels at both ends that send focus back inside.
        const sentinels = trap.querySelectorAll('[data-p-hidden-focusable="true"]');
        expect(sentinels.length).toBe(2);
        (sentinels[1] as HTMLElement).focus();
        await waitFor(fixture, () => document.activeElement?.id === 'first');
        (sentinels[0] as HTMLElement).focus();
        await waitFor(fixture, () => document.activeElement?.id === 'last');
    });
});
