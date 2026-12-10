# Configuration

Application wide configuration for ngx-prime.

## Csp-

The nonce value to use on dynamically generated style elements in core.

```typescript
provideNgxPrime({ 
    csp: {
        nonce: '...'
    }
})
```

## Dynamic-

Inject the ngx-prime to your application to update the initial configuration at runtime.

```typescript
import { Component, OnInit } from '@angular/core';
import { NgxPrime } from '@wawjs/ngx-prime/config';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private ngx-prime: ngx-prime) {}

    ngOnInit() {
        this.NgxPrime.ripple.set(true);
    }
}
```

## Filtermode-

Default filter modes to display on DataTable filter menus.

```typescript
import { ngx-primeConfig } from '@wawjs/ngx-prime/api';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private ngx-primeConfig: ngx-primeConfig) {}

    ngOnInit() {
        ngx-primeConfig.filterMatchModeOptions = {
            text: [FilterMatchMode.STARTS_WITH, FilterMatchMode.CONTAINS, FilterMatchMode.NOT_CONTAINS, FilterMatchMode.ENDS_WITH, FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS],
            numeric: [FilterMatchMode.EQUALS, FilterMatchMode.NOT_EQUALS, FilterMatchMode.LESS_THAN, FilterMatchMode.LESS_THAN_OR_EQUAL_TO, FilterMatchMode.GREATER_THAN, FilterMatchMode.GREATER_THAN_OR_EQUAL_TO],
            date: [FilterMatchMode.DATE_IS, FilterMatchMode.DATE_IS_NOT, FilterMatchMode.DATE_BEFORE, FilterMatchMode.DATE_AFTER]
        };
    }
}
```

## Inputvariant-

Input fields come in two styles, default is outlined with borders around the field whereas filled alternative adds a background color to the field. A theme such as Material may add more additional design changes per each variant.

## Api

Locale Options

## Repository

Ready to use settings for locales are available at the community supported css-prime locale repository. We'd appreciate if you could contribute to this repository with pull requests and share it with the rest of the community.

## Runtime

The translations can be changed dynamically at runtime, here is an example with ngx-translate.

```typescript
import { Component, OnInit } from '@angular/core';
import { NgxPrime } from '@wawjs/ngx-prime/config';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private config: ngx-prime, private translateService: TranslateService) {}

    ngOnInit() {
        this.translateService.setDefaultLang('en');
    }

    translate(lang: string) {
        this.translateService.use(lang);
        this.translateService.get('ngx-prime').subscribe(res => this.NgxPrime.setTranslation(res));
    }
}
```

## Translation

A translation is specified using the translation property during initialization.

```typescript
provideNgxPrime({ 
    translation: {
        accept: 'Aceptar',
        reject: 'Rechazar',
        //translations
    }
})
```

## Overlayappendto-

Defines the default location of the overlays; self refers to the host element and body targets the document body. Defaults to self .

## Provider-

The initial configuration is defined by the provideNgxPrime provider during application startup.

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideNgxPrime } from '@wawjs/ngx-prime/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideAnimationsAsync(),
        provideNgxPrime({ /* options */ })
    ]
};
```

## Ripple-

Ripple is an optional animation for the supported components such as buttons. It is disabled by default.

```typescript
provideNgxPrime({ 
    ripple: true
})
```

## Theme-

ngx-prime provides 4 predefined themes out of the box; Aura, Material, Lara and Nora. See the theming documentation for details.

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideNgxPrime } from '@wawjs/ngx-prime/config';

import Aura from '@wawjs/css-prime-themes/aura';

export const appConfig: ApplicationConfig = {
    providers: [
        provideAnimationsAsync(),
        provideNgxPrime({
            theme: {
                preset: Aura,
                options: {
                    prefix: 'p',
                    darkModeSelector: 'system',
                    cssLayer: false
                }
            }
        })
    ]
};
```

## Zindex-

ZIndexes are managed automatically to make sure layering of overlay components work seamlessly when combining multiple components. Still there may be cases where you'd like to configure the configure default values such as a custom layout where header section is fixed. In a case like this, dropdown needs to be displayed below the application header but a modal dialog should be displayed above. ngx-prime configuration offers the zIndex property to customize the default values for components categories. Default values are described below and can be customized when setting up ngx-prime.

```typescript
import { NgxPrimeConfig } from '@wawjs/ngx-prime/api';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

    constructor(private NgxPrimeConfig: NgxPrimeConfig) {}

    ngOnInit() {
        this.NgxPrimeConfig.zIndex = {
            modal: 1100,    // dialog, sidebar
            overlay: 1000,  // dropdown, overlaypanel
            menu: 1000,     // overlay menus
            tooltip: 1100   // tooltip
        };
    }
}
```

