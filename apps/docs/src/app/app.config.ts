import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { ConfirmationService, MessageService } from '@wawjs/ngx-prime/api';
import { provideNgxPrime } from '@wawjs/ngx-prime/config';
import { routes } from './app.routes';
import { demoUploadInterceptor } from './feature/doc/demo-upload.interceptor';
import Noir from './feature/config/theme.preset';

export const appConfig: ApplicationConfig = {
    providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
        provideHttpClient(withFetch(), withInterceptors([demoUploadInterceptor])),
        provideClientHydration(withEventReplay()),
        provideNgxPrime({ theme: Noir, ripple: false }),
        MessageService,
        ConfirmationService
    ]
};
