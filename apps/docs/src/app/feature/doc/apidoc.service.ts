import ApiKeys from '@/data/api-keys.json';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

const known = new Set<string>(ApiKeys);

/**
 * API documentation, one JSON file per module (`/data/api/<module>.json`, built by
 * `scripts/build-apidoc.mjs`). The API, theming and pass-through tabs ask for the modules they show.
 */
@Injectable({ providedIn: 'root' })
export class ApiDocService {
    private http = inject(HttpClient);
    private platformId = inject(PLATFORM_ID);
    private requests = new Map<string, Promise<void>>();

    /** Modules loaded so far, by lowercase name. Read it inside computed() to react to loads. */
    readonly docs = signal<Record<string, any>>({});

    /** Loads the modules that exist among `names` (case does not matter). */
    ensure(names: string[]): Promise<void> {
        if (!isPlatformBrowser(this.platformId)) {
            return Promise.resolve();
        }

        const keys = [...new Set(names.filter(Boolean).map((n) => n.toLowerCase()))].filter((k) => known.has(k));

        return Promise.all(keys.map((key) => this.load(key))).then(() => undefined);
    }

    private load(key: string): Promise<void> {
        if (!this.requests.has(key)) {
            this.requests.set(
                key,
                firstValueFrom(this.http.get(`/data/api/${key}.json`))
                    .then((doc) => this.docs.update((all) => ({ ...all, [key]: doc })))
                    .catch(() => undefined)
            );
        }

        return this.requests.get(key);
    }
}
