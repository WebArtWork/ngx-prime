import { DeferredDemo } from '@/app/shared/demo/deferreddemo';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { NodeService } from '@/app/feature/demo-data/nodeservice';
import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { TreeNode } from '@wawjs/ngx-prime/api';
import { SkeletonModule } from '@wawjs/ngx-prime/skeleton';
import { TreeTableModule } from '@wawjs/ngx-prime/treetable';

@Component({
    selector: 'app-loadingskeleton-doc',
    standalone: true,
    imports: [TreeTableModule, AppDocSectionText, AppCode, DeferredDemo, SkeletonModule],
    template: ` <app-docsectiontext>
            <p>Skeleton component can be used as a placeholder during the loading process.</p>
        </app-docsectiontext>
        <app-p-deferred-demo (demoLoad)="loadDemoData()">
            <div class="card">
                <p-treetable [value]="files()" [scrollable]="true" [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template #header>
                        <tr>
                            <th>Name</th>
                            <th>Size</th>
                            <th>Type</th>
                        </tr>
                    </ng-template>
                    <ng-template #body>
                        <tr>
                            <td><p-skeleton /></td>
                            <td><p-skeleton /></td>
                            <td><p-skeleton /></td>
                        </tr>
                    </ng-template>
                </p-treetable>
            </div>
        </app-p-deferred-demo>
        <app-code></app-code>`,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingSkeletonDoc {
    private nodeService = inject(NodeService);

    files = signal<TreeNode[]>([]);

    loadDemoData() {
        this.nodeService.getFilesystem().then((files) => this.files.set(files));
    }
}
