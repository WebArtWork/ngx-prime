import { Code } from '@/app/feature/doc/code';
import { Component, Input } from '@angular/core';
import { AppCode } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-import-doc',
    standalone: true,
    imports: [AppCode],
    template: ` <app-code [code]="code" [hideToggleCode]="true"></app-code>`
})
export class ImportDoc {
    @Input() id: string;

    @Input() title: string;

    code: Code = {
        typescript: `import { OverlayModule } from '@wawjs/ngx-prime/overlay';`
    };
}
