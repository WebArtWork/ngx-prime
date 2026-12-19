import { Component } from '@angular/core';
import { AvatarModule } from '@wawjs/ngx-prime/avatar';
import { AvatarGroupModule } from '@wawjs/ngx-prime/avatargroup';
import { query, queryAll, render } from '../../testing';

// PrimeNG Avatar and AvatarGroup docs markup.
@Component({
    imports: [AvatarModule, AvatarGroupModule],
    template: `
        <p-avatar-group>
            <p-avatar image="/images/demo/avatar/amyelsner.svg" size="large" shape="circle" ariaLabel="Amy" />
            <p-avatar label="P" size="large" shape="circle" />
            <p-avatar label="+2" shape="circle" />
        </p-avatar-group>
        <p-avatar icon="pi pi-user" class="lone" />
    `
})
class Host {}

describe('Avatar with PrimeNG markup', () => {
    it('renders image, label and icon avatars with their size and shape', async () => {
        const { el } = await render(Host);
        const avatars = queryAll(el, 'p-avatar-group p-avatar');
        expect(avatars.length).toBe(3);
        expect(query<HTMLImageElement>(avatars[0], 'img').getAttribute('src')).toBe('/images/demo/avatar/amyelsner.svg');
        expect(avatars[0].getAttribute('aria-label')).toBe('Amy');
        expect(avatars[1].textContent?.trim()).toBe('P');
        expect(avatars[1].className).toContain('p-avatar-lg');
        expect(avatars[1].className).toContain('p-avatar-circle');
        expect(query(el, 'p-avatar.lone .pi-user')).toBeTruthy();
        expect(query(el, 'p-avatar-group').className).toContain('p-avatar-group');
    });
});
