import { Component } from '@angular/core';
import { TimelineModule } from '@wawjs/ngx-prime/timeline';
import { queryAll, render } from '../../testing';

// PrimeNG Timeline docs markup.
@Component({
    imports: [TimelineModule],
    template: `
        <p-timeline [value]="events">
            <ng-template #content let-event>
                {{ event.status }}
            </ng-template>
        </p-timeline>
    `
})
class Host {
    events = [{ status: 'Ordered' }, { status: 'Processing' }, { status: 'Shipped' }];
}

describe('Timeline with PrimeNG markup', () => {
    it('renders one event with a marker per item', async () => {
        const { el } = await render(Host);
        expect(queryAll(el, '.p-timeline-event-content').map((c) => c.textContent?.trim())).toEqual(['Ordered', 'Processing', 'Shipped']);
        expect(queryAll(el, '.p-timeline-event-marker').length).toBe(3);
        expect(queryAll(el, '.p-timeline-event-connector').length).toBe(2);
    });
});
