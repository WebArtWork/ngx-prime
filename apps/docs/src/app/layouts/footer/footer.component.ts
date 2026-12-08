import { Component } from '@angular/core';
import packageJson from '../../../../../../packages/ngx-prime/package.json';

@Component({
    selector: 'app-footer',
    template: `
        <div class="layout-footer">
            <div>
                <span>ngx-prime {{ version }} maintained by </span>
                <a href="https://github.com/WebArtWork/ngx-prime" target="_blank" rel="noopener noreferrer">Web Art Work</a>
            </div>
        </div>
    `
})
export class FooterComponent {
    readonly version = packageJson.version;
}
