import { Component } from '@angular/core';
import type { TreeNode } from '@wawjs/ngx-prime/api';
import { TreeModule } from '@wawjs/ngx-prime/tree';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG Tree docs markup with single selection.
@Component({
    imports: [TreeModule],
    template: `<p-tree [value]="files" selectionMode="single" [(selection)]="selected" class="w-full md:w-[30rem]" />`
})
class Host {
    selected: TreeNode | null = null;
    files: TreeNode[] = [
        {
            key: '0',
            label: 'Documents',
            children: [
                { key: '0-0', label: 'Work' },
                { key: '0-1', label: 'Home' }
            ]
        },
        { key: '1', label: 'Events' }
    ];
}

describe('Tree with PrimeNG markup', () => {
    it('renders a tree with collapsed root items', async () => {
        const { el } = await render(Host);
        expect(query(el, '[role="tree"]')).toBeTruthy();
        const items = queryAll(el, '[role="treeitem"]');
        expect(items.map((i) => i.getAttribute('aria-label'))).toEqual(['Documents', 'Events']);
        expect(items[0].getAttribute('aria-expanded')).toBe('false');
        expect(items[0].getAttribute('aria-level')).toBe('1');
    });

    it('expands a node with its toggle button', async () => {
        const { fixture, el } = await render(Host);
        query(el, '.p-tree-node-toggle-button').click();
        await settle(fixture);
        expect(queryAll(el, '[role="treeitem"]').map((i) => i.getAttribute('aria-label'))).toEqual(['Documents', 'Work', 'Home', 'Events']);
        expect(queryAll(el, '[role="treeitem"]')[0].getAttribute('aria-expanded')).toBe('true');
    });

    it('selects a node on click', async () => {
        const { fixture, el, host } = await render(Host);
        query(queryAll(el, '[role="treeitem"]')[1], '.p-tree-node-content').click();
        await settle(fixture);
        expect(host.selected?.key).toBe('1');
        expect(queryAll(el, '[role="treeitem"]')[1].getAttribute('aria-selected')).toBe('true');
    });
});
