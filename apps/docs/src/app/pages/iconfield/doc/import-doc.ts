import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';
import { AppCodeModule } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-import-doc',
    standalone: true,
    imports: [AppCodeModule],
    template: `<app-code [code]="code" [hideToggleCode]="true"></app-code> `
})
export class ImportDoc {
    code: Code = {
        typescript: `import { IconFieldModule } from '@wawjs/ngx-prime/iconfield';
import { InputIconModule } from '@wawjs/ngx-prime/inputicon';`
    };
}
