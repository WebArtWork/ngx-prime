import { Demo } from '@/app/feature/doc/democode';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

/**
 * Demo source code, one JSON file per route (`/data/demos/<route>.json`, built by
 * `scripts/build-demo-code.mjs`). A page fetches only its own file, on the first code block.
 */
@Injectable({ providedIn: 'root' })
export class DemoCodeService {
    private http = inject(HttpClient);
    private platformId = inject(PLATFORM_ID);
    private requests = new Map<string, Promise<void>>();

    /** Every demo loaded so far, by selector (`button-basic-demo`). */
    readonly demos = signal<Record<string, Demo>>({});

    /** Loaded routes; a route without a file still lands here, so code blocks stop waiting. */
    readonly loaded = signal<ReadonlySet<string>>(new Set());

    load(route: string): Promise<void> {
        if (!route || !isPlatformBrowser(this.platformId)) {
            return Promise.resolve();
        }

        if (!this.requests.has(route)) {
            this.requests.set(route, this.fetch(route));
        }

        return this.requests.get(route);
    }

    getCode(selector: string): Demo | null {
        return this.demos()[selector] ?? null;
    }

    isLoaded(route: string): boolean {
        return this.loaded().has(route);
    }

    private async fetch(route: string): Promise<void> {
        try {
            const data = await firstValueFrom(this.http.get<Record<string, Demo>>(`/data/demos/${route}.json`));

            this.demos.update((all) => ({ ...all, ...data }));
        } catch {
            // Pages without demos (guides, overviews) have no file.
        }

        this.loaded.update((set) => new Set(set).add(route));
    }
}
