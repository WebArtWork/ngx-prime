import { Component } from '@angular/core';
import { FileUploadModule, type FileSelectEvent } from '@wawjs/ngx-prime/fileupload';
import { query, render, settle } from '../../testing';

// PrimeNG FileUpload docs markup (basic), without auto upload.
@Component({
    imports: [FileUploadModule],
    template: `<p-fileupload #fu mode="basic" chooseLabel="Choose" chooseIcon="pi pi-upload" name="demo[]" url="/api/upload" accept="image/*" maxFileSize="1000000" (onSelect)="onSelect($event)" />`
})
class Host {
    selected: string[] = [];

    onSelect(event: FileSelectEvent) {
        this.selected = event.currentFiles.map((file) => file.name);
    }
}

@Component({
    imports: [FileUploadModule],
    template: `<p-fileupload mode="basic" chooseLabel="Choose" name="demo[]" url="/api/upload" accept="application/pdf" (onSelect)="onSelect($event)" />`
})
class PdfHost extends Host {}

describe('FileUpload with PrimeNG markup', () => {
    it('renders a choose button and a hidden file input with the accept filter', async () => {
        const { el } = await render(Host);
        expect(el.textContent).toContain('Choose');
        const input = query<HTMLInputElement>(el, 'input[type="file"]');
        expect(input.accept).toBe('image/*');
    });

    it('reports selected files', async () => {
        // A PDF, so no image preview is read: jsdom cannot read Blob bytes.
        const { fixture, el, host } = await render(PdfHost);
        const input = query<HTMLInputElement>(el, 'input[type="file"]');
        const file = new File(['x'], 'report.pdf', { type: 'application/pdf' });
        Object.defineProperty(input, 'files', { value: [file] });
        input.dispatchEvent(new Event('change', { bubbles: true }));
        await settle(fixture);
        expect(host.selected).toEqual(['report.pdf']);
    });
});
