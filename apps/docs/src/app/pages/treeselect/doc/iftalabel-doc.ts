import { NodeService } from '@/app/feature/demo-data/nodeservice';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TreeSelectModule } from '@wawjs/ngx-prime/treeselect';
import { IftaLabelModule } from '@wawjs/ngx-prime/iftalabel';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';

@Component({
    selector: 'app-iftalabel-doc',
    standalone: true,
    imports: [FormsModule, RouterModule, TreeSelectModule, IftaLabelModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>IftaLabel is used to create infield top aligned labels. Visit <a routerLink="/iftalabel">IftaLabel</a> documentation for more information.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <p-iftalabel class="w-full md:w-80">
                <p-treeselect [(ngModel)]="selectedValue" inputId="t_file" [options]="nodes" class="w-full" />
                <label for="t_file">File</label>
            </p-iftalabel>
        </div>
        <app-code></app-code>
    `
})
export class IftaLabelDoc {
    private nodeService = inject(NodeService);

    nodes!: any[];

    selectedValue: any;

    constructor() {
        this.nodeService.getFiles().then((files) => (this.nodes = files));
    }
}
