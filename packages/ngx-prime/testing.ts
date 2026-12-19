import { provideZonelessChangeDetection, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

/** Renders a host component the way an app does: zoneless, settled after the first change detection. */
export async function render<T>(type: Type<T>, setup?: (host: T) => void): Promise<{ fixture: ComponentFixture<T>; host: T; el: HTMLElement }> {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(type);
    setup?.(fixture.componentInstance);
    await settle(fixture);
    return { fixture, host: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
}

/** Lets ngModel writes and effects finish: they take more than one turn. */
export async function settle(fixture: ComponentFixture<unknown>) {
    await fixture.whenStable();
    await fixture.whenStable();
}

export function query<E extends Element = HTMLElement>(root: ParentNode, selector: string): E {
    const element = root.querySelector<E>(selector);
    if (!element) throw new Error(`No element for ${selector}`);
    return element;
}

export function queryAll<E extends Element = HTMLElement>(root: ParentNode, selector: string): E[] {
    return Array.from(root.querySelectorAll<E>(selector));
}

export function key(target: Element, code: string, init: KeyboardEventInit = {}) {
    const keyName = code === 'Space' ? ' ' : code.startsWith('Key') ? code.slice(3).toLowerCase() : code.startsWith('Digit') ? code.slice(5) : code;
    const event = new KeyboardEvent('keydown', { code, key: keyName, bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    return event;
}

export function type(input: HTMLInputElement | HTMLTextAreaElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
}
