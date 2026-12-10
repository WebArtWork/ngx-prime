// Generates the demo images of the docs (products, gallery scenes, avatars, dock icons, misc) as
// SVG into public/images. Every image is our own artwork, drawn here; nothing is downloaded.
// node scripts/build-demo-images.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../public/images');
let count = 0;

const write = (path, svg) => {
    const file = join(out, path);

    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, svg.replace(/\n\s*/g, ''));
    count++;
};

const svg = (w, h, body, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;

// Small deterministic random generator, so every run draws the same pictures.
const rng = (seed) => () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;

    return seed / 4294967296;
};

// ---------- Scenes: layered hills under a sky, used for gallery, nature and wallpapers ----------

const palettes = [
    { sky: ['#0ea5e9', '#bae6fd'], sun: '#fef08a', hills: ['#155e75', '#0e7490', '#14b8a6', '#5eead4'] },
    { sky: ['#f97316', '#fde68a'], sun: '#fff7ed', hills: ['#7c2d12', '#9a3412', '#c2410c', '#fb923c'] },
    { sky: ['#6366f1', '#c7d2fe'], sun: '#e0e7ff', hills: ['#312e81', '#3730a3', '#4f46e5', '#818cf8'] },
    { sky: ['#10b981', '#d1fae5'], sun: '#fefce8', hills: ['#064e3b', '#065f46', '#059669', '#6ee7b7'] },
    { sky: ['#ec4899', '#fbcfe8'], sun: '#fff1f2', hills: ['#831843', '#9d174d', '#db2777', '#f9a8d4'] },
    { sky: ['#0f172a', '#334155'], sun: '#f1f5f9', hills: ['#020617', '#0f172a', '#1e293b', '#475569'] },
    { sky: ['#f59e0b', '#fef3c7'], sun: '#ffffff', hills: ['#78350f', '#92400e', '#b45309', '#f59e0b'] },
    { sky: ['#06b6d4', '#cffafe'], sun: '#ffffff', hills: ['#164e63', '#155e75', '#0891b2', '#67e8f9'] }
];

const ridge = (random, w, h, base, amp) => {
    const points = [];
    const steps = 8;

    for (let i = 0; i <= steps; i++) {
        points.push([(w / steps) * i, base - random() * amp]);
    }

    let d = `M0 ${h} L0 ${points[0][1].toFixed(1)}`;

    for (let i = 1; i < points.length; i++) {
        const [x0, y0] = points[i - 1];
        const [x1, y1] = points[i];
        const cx = (x0 + x1) / 2;

        d += ` C${cx.toFixed(1)} ${y0.toFixed(1)} ${cx.toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }

    return `${d} L${w} ${h} Z`;
};

const scene = (w, h, seed, { night = false } = {}) => {
    const random = rng(seed * 7919 + 17);
    const p = palettes[seed % palettes.length];
    const sky = night ? ['#020617', '#1e1b4b'] : p.sky;
    const sunX = w * (0.2 + random() * 0.6);
    const sunY = h * (0.18 + random() * 0.15);
    const id = `s${seed}${night ? 'n' : ''}`;
    let body = `<rect width="${w}" height="${h}" fill="url(#${id})"/>`;

    body += `<circle cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="${(h * 0.09).toFixed(1)}" fill="${night ? '#e2e8f0' : p.sun}" opacity="0.95"/>`;

    if (night) {
        for (let i = 0; i < 40; i++) {
            body += `<circle cx="${(random() * w).toFixed(1)}" cy="${(random() * h * 0.5).toFixed(1)}" r="${(h * 0.004 + random() * h * 0.003).toFixed(2)}" fill="#fff" opacity="${(0.4 + random() * 0.6).toFixed(2)}"/>`;
        }
    }

    p.hills.forEach((color, i) => {
        const base = h * (0.45 + i * 0.13);

        body += `<path d="${ridge(random, w, h, base, h * (0.25 - i * 0.03))}" fill="${color}" opacity="${night ? 0.75 : 1}"/>`;
    });

    return svg(w, h, body, `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>`);
};

for (let i = 1; i <= 15; i++) {
    write(`galleria/galleria${i}.svg`, scene(800, 600, i));
    write(`galleria/galleria${i}s.svg`, scene(80, 60, i));
}

for (let i = 1; i <= 12; i++) {
    write(`demo/nature/nature${i}.svg`, scene(500, 313, i + 20));
}

for (let i = 1; i <= 15; i++) {
    write(`demo/galleria/galleria${i}.svg`, scene(500, 313, i + 40));
}

write('compare/island1.svg', scene(728, 410, 3));
write('compare/island2.svg', scene(728, 410, 3, { night: true }));
write('card.svg', scene(1089, 579, 9));
write('dock/window.svg', scene(2880, 1200, 2));

// ---------- Products: flat illustrations on a soft background, 300x200 ----------

const colors = {
    bamboo: '#a16207',
    black: '#1f2937',
    blue: '#2563eb',
    brown: '#92400e',
    chakra: '#9333ea',
    galaxy: '#4f46e5',
    game: '#334155',
    gaming: '#dc2626',
    gold: '#ca8a04',
    green: '#16a34a',
    grey: '#6b7280',
    headphones: '#0f172a',
    light: '#86efac',
    lime: '#84cc16',
    mini: '#475569',
    painted: '#e11d48',
    pink: '#ec4899',
    purple: '#7c3aed',
    shoes: '#b45309',
    sneakers: '#0ea5e9',
    teal: '#0d9488',
    yellow: '#eab308',
    yoga: '#14b8a6'
};

const shapes = {
    watch: (c) =>
        `<rect x="130" y="20" width="40" height="160" rx="10" fill="${c}" opacity="0.85"/><circle cx="150" cy="100" r="44" fill="#fff" stroke="${c}" stroke-width="10"/><path d="M150 100 V72 M150 100 L170 112" stroke="#111827" stroke-width="5" stroke-linecap="round"/>`,
    band: (c) => `<rect x="138" y="18" width="24" height="164" rx="12" fill="${c}"/><rect x="124" y="74" width="52" height="52" rx="14" fill="#111827"/><rect x="132" y="82" width="36" height="36" rx="8" fill="${c}" opacity="0.5"/>`,
    shirt: (c) => `<path d="M112 40 L130 30 Q150 46 170 30 L188 40 L214 70 L194 88 L182 78 L182 172 L118 172 L118 78 L106 88 L86 70 Z" fill="${c}"/>`,
    bracelet: (c) =>
        `<ellipse cx="150" cy="104" rx="70" ry="48" fill="none" stroke="${c}" stroke-width="12"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${(150 + 70 * Math.cos((i * Math.PI) / 4)).toFixed(1)}" cy="${(104 + 48 * Math.sin((i * Math.PI) / 4)).toFixed(1)}" r="11" fill="${c}"/>`).join('')}`,
    purse: (c) => `<path d="M118 82 Q118 40 150 40 Q182 40 182 82" fill="none" stroke="${c}" stroke-width="8"/><rect x="92" y="78" width="116" height="92" rx="16" fill="${c}"/><rect x="140" y="104" width="20" height="14" rx="3" fill="#fde68a"/>`,
    earrings: (c) => `<circle cx="118" cy="50" r="8" fill="${c}"/><path d="M118 58 L98 140 L138 140 Z" fill="${c}" opacity="0.85"/><circle cx="182" cy="50" r="8" fill="${c}"/><path d="M182 58 L162 140 L202 140 Z" fill="${c}" opacity="0.85"/>`,
    controller: (c) =>
        `<path d="M96 76 Q150 58 204 76 Q232 84 228 136 Q224 164 204 160 Q190 156 178 134 L122 134 Q110 156 96 160 Q76 164 72 136 Q68 84 96 76 Z" fill="${c}"/><path d="M104 104 H132 M118 90 V118" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="182" cy="96" r="7" fill="#f87171"/><circle cx="198" cy="112" r="7" fill="#60a5fa"/>`,
    set: (c) =>
        `<rect x="60" y="120" width="180" height="50" rx="10" fill="#1f2937"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${72 + i * 18}" y="132" width="12" height="10" rx="2" fill="${c}"/>`).join('')}<path d="M176 40 Q210 40 210 80 Q210 104 188 104 L176 104 Z" fill="${c}"/>`,
    phone: (c) =>
        `<rect x="112" y="20" width="76" height="160" rx="16" fill="${c}"/><rect x="124" y="32" width="22" height="34" rx="8" fill="#111827" opacity="0.8"/><circle cx="135" cy="41" r="5" fill="#94a3b8"/><circle cx="135" cy="57" r="5" fill="#94a3b8"/>`,
    earbuds: (c) =>
        `<rect x="88" y="104" width="124" height="70" rx="30" fill="#e5e7eb"/><path d="M118 40 a18 18 0 1 1 0 36 v36" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M182 40 a18 18 0 1 0 0 36 v36" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/>`,
    headphones: (c) =>
        `<path d="M90 120 V100 Q90 40 150 40 Q210 40 210 100 V120" fill="none" stroke="${c}" stroke-width="12"/><rect x="74" y="104" width="36" height="64" rx="14" fill="${c}"/><rect x="190" y="104" width="36" height="64" rx="14" fill="${c}"/>`,
    speakers: (c) =>
        `<rect x="70" y="40" width="70" height="130" rx="12" fill="${c}"/><rect x="160" y="40" width="70" height="130" rx="12" fill="${c}"/>${[105, 195].map((x) => `<circle cx="${x}" cy="125" r="24" fill="#111827"/><circle cx="${x}" cy="70" r="12" fill="#111827"/>`).join('')}`,
    necklace: (c) => `<path d="M90 30 Q150 140 210 30" fill="none" stroke="#d4d4d8" stroke-width="5"/><path d="M150 112 L132 136 L150 172 L168 136 Z" fill="${c}"/>`,
    shoe: (c) =>
        `<path d="M60 150 L64 96 Q86 92 104 112 Q126 126 170 128 Q232 132 240 160 L240 172 L60 172 Z" fill="${c}"/><rect x="60" y="164" width="180" height="10" rx="4" fill="#f5f5f4"/><path d="M108 116 L124 108 M120 122 L136 114 M132 126 L148 118" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    mat: (c) => `<rect x="60" y="120" width="180" height="40" rx="8" fill="${c}"/><circle cx="220" cy="140" r="34" fill="${c}"/><circle cx="220" cy="140" r="22" fill="#fff" opacity="0.4"/>`
};

const productShape = (name) => {
    if (name.includes('watch')) return 'watch';
    if (name.includes('band')) return 'band';
    if (name.includes('t-shirt')) return 'shirt';
    if (name.includes('bracelet')) return 'bracelet';
    if (name.includes('purse')) return 'purse';
    if (name.includes('earrings')) return 'earrings';
    if (name.includes('controller')) return 'controller';
    if (name.includes('gaming-set')) return 'set';
    if (name.includes('phone-case')) return 'phone';
    if (name.includes('earbuds')) return 'earbuds';
    if (name.includes('headphones')) return 'headphones';
    if (name.includes('speakers')) return 'speakers';
    if (name.includes('necklace')) return 'necklace';
    if (name.includes('shoes') || name.includes('sneakers')) return 'shoe';

    return 'mat';
};

const products = [
    'bamboo-watch',
    'black-watch',
    'blue-band',
    'blue-t-shirt',
    'bracelet',
    'brown-purse',
    'chakra-bracelet',
    'galaxy-earrings',
    'game-controller',
    'gaming-set',
    'gold-phone-case',
    'green-earbuds',
    'green-t-shirt',
    'grey-t-shirt',
    'headphones',
    'light-green-t-shirt',
    'lime-band',
    'mini-speakers',
    'painted-phone-case',
    'pink-band',
    'pink-purse',
    'purple-band',
    'purple-gemstone-necklace',
    'purple-t-shirt',
    'shoes',
    'sneakers',
    'teal-t-shirt',
    'yellow-earbuds',
    'yoga-mat',
    'yoga-set'
];

for (const name of products) {
    const color = colors[name.split('-')[0]] ?? '#64748b';

    write(`demo/product/${name}.svg`, svg(300, 200, `<rect width="300" height="200" fill="#f1f5f9"/><ellipse cx="150" cy="184" rx="96" ry="8" fill="#0f172a" opacity="0.08"/>${shapes[productShape(name)](color)}`));
}

// ---------- Avatars: initials on a colored circle ----------

const people = {
    amyelsner: 'Amy Elsner',
    annafali: 'Anna Fali',
    asiyajavayant: 'Asiya Javayant',
    bernardodominic: 'Bernardo Dominic',
    elwinsharvill: 'Elwin Sharvill',
    ionibowcher: 'Ioni Bowcher',
    ivanmagalhaes: 'Ivan Magalhaes',
    onyamalimba: 'Onyama Limba',
    stephenshaw: 'Stephen Shaw',
    xuxuefeng: 'Xu Xuefeng',
    walter: 'Walter White'
};
const avatarColors = ['#0ea5e9', '#f97316', '#8b5cf6', '#10b981', '#ec4899', '#eab308', '#14b8a6', '#6366f1', '#ef4444', '#64748b', '#22c55e'];

Object.entries(people).forEach(([file, name], i) => {
    const initials = name
        .split(' ')
        .map((part) => part[0])
        .join('');
    const size = file === 'walter' ? 100 : 200;

    write(
        `demo/avatar/${file}.svg`,
        svg(
            size,
            size,
            `<rect width="${size}" height="${size}" fill="${avatarColors[i]}"/><circle cx="${size / 2}" cy="${size * 0.4}" r="${size * 0.17}" fill="#fff" opacity="0.25"/><path d="M${size * 0.18} ${size} Q${size / 2} ${size * 0.5} ${size * 0.82} ${size}" fill="#fff" opacity="0.25"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="${size * 0.34}" fill="#fff">${initials}</text>`
        )
    );
});

// ---------- Dock icons: rounded tiles with a simple glyph ----------

const tile = (top, bottom, glyph) =>
    svg(86, 86, `<rect x="3" y="3" width="80" height="80" rx="18" fill="url(#g)"/>${glyph}`, `<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`);

write('dock/finder.svg', tile('#38bdf8', '#2563eb', `<path d="M22 30 h16 l6 6 h20 v24 h-42 z" fill="#fff"/>`));
write('dock/appstore.svg', tile('#a78bfa', '#6d28d9', `<path d="M43 22 L62 60 M43 22 L24 60 M30 50 H56" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>`));
write('dock/photos.svg', tile('#fde68a', '#f97316', `<circle cx="43" cy="43" r="16" fill="none" stroke="#fff" stroke-width="6"/><circle cx="43" cy="43" r="5" fill="#fff"/>`));
write('dock/safari.svg', tile('#5eead4', '#0d9488', `<circle cx="43" cy="43" r="22" fill="none" stroke="#fff" stroke-width="4"/><path d="M33 53 L39 39 L53 33 L47 47 Z" fill="#fff"/>`));
write('dock/terminal.svg', tile('#334155', '#020617', `<path d="M24 32 L36 43 L24 54" stroke="#4ade80" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M42 56 H60" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`));
write('dock/github.svg', tile('#475569', '#0f172a', `<path d="M34 30 L22 43 L34 56 M52 30 L64 43 L52 56" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`));
write(
    'dock/trash.svg',
    svg(
        200,
        200,
        `<rect x="56" y="46" width="88" height="12" rx="6" fill="#94a3b8"/><rect x="84" y="34" width="32" height="14" rx="5" fill="#94a3b8"/><path d="M62 64 H138 L130 172 H70 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="4"/><path d="M86 80 V156 M100 80 V156 M114 80 V156" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>`
    )
);

// ---------- Misc ----------

write('demo/rating/custom-icon.svg', svg(48, 48, `<path d="M24 6 L29 19 L43 19 L32 28 L36 42 L24 34 L12 42 L16 28 L5 19 L19 19 Z" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>`));
write('demo/rating/custom-icon-active.svg', svg(48, 48, `<path d="M24 6 L29 19 L43 19 L32 28 L36 42 L24 34 L12 42 L16 28 L5 19 L19 19 Z" fill="#f59e0b" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/>`));
write(
    'stepper/content.svg',
    svg(
        240,
        156,
        `<rect width="240" height="156" rx="12" fill="#f1f5f9"/><rect x="20" y="20" width="200" height="16" rx="8" fill="#cbd5e1"/><rect x="20" y="48" width="140" height="12" rx="6" fill="#e2e8f0"/><rect x="20" y="70" width="200" height="62" rx="10" fill="#e2e8f0"/><circle cx="56" cy="101" r="16" fill="#94a3b8"/><rect x="84" y="88" width="110" height="10" rx="5" fill="#cbd5e1"/><rect x="84" y="106" width="80" height="10" rx="5" fill="#cbd5e1"/>`
    )
);
write('flag/placeholder.svg', svg(44, 30, ''));

// Styled mode: a theme preset feeds design tokens, which become CSS variables used by the components.
const box = (x, title, lines, fill) =>
    `<rect x="${x}" y="40" width="300" height="200" rx="18" fill="${fill}" stroke="#cbd5e1" stroke-width="2"/><text x="${x + 150}" y="92" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="#0f172a">${title}</text>${lines
        .map((line, i) => `<text x="${x + 150}" y="${140 + i * 38}" text-anchor="middle" font-family="Menlo, Consolas, monospace" font-size="20" fill="#334155">${line}</text>`)
        .join('')}`;
const arrow = (x) => `<path d="M${x} 140 H${x + 80}" stroke="#64748b" stroke-width="6"/><path d="M${x + 80} 126 L${x + 104} 140 L${x + 80} 154 Z" fill="#64748b"/>`;

write(
    'theming/styled-architecture.svg',
    svg(
        1400,
        280,
        `<rect width="1400" height="280" fill="#ffffff"/>${box(20, 'Preset', ['Aura, Lara, Nora', 'Material, Noir'], '#f8fafc')}${arrow(340)}${box(460, 'Design tokens', ['primitive', 'semantic', 'component'], '#f0fdf4')}${arrow(780)}${box(900, 'CSS variables', ['--p-primary-color', '--p-button-...'], '#eff6ff')}`
    )
);

console.log(`Demo images: ${count} files in ${out}`);
