import { HttpEvent, HttpEventType, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

/** Upload URL used by the FileUpload demos; an app points it at its own server. */
export const DEMO_UPLOAD_URL = '/api/upload';

/**
 * The docs are static, so the FileUpload demos get a local answer: progress, then success.
 * Files never leave the browser.
 */
export const demoUploadInterceptor: HttpInterceptorFn = (req, next) => {
    if (req.method !== 'POST' || !req.url.endsWith(DEMO_UPLOAD_URL)) {
        return next(req);
    }

    return new Observable<HttpEvent<unknown>>((subscriber) => {
        const steps = [25, 50, 75, 100];
        const timers = steps.map((percent, i) =>
            setTimeout(
                () => {
                    subscriber.next({ type: HttpEventType.UploadProgress, loaded: percent, total: 100 });

                    if (percent === 100) {
                        subscriber.next(new HttpResponse({ status: 200, body: { uploaded: true }, url: req.url }));
                        subscriber.complete();
                    }
                },
                150 * (i + 1)
            )
        );

        return () => timers.forEach(clearTimeout);
    });
};
