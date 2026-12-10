import { AppDoc } from '@/app/shared/doc/app.doc';
import { ReversedKeysDoc } from '@/app/pages/splitbutton/doc/reversedkeys-doc';
import { ArchitectureDoc } from '@/app/pages/theming/doc/styled/architecture-doc';
import { ColorsDoc } from '@/app/pages/theming/doc/styled/colors-doc';
import { ColorSchemeDoc } from '@/app/pages/theming/doc/styled/colorscheme-doc';
import { ComponentDoc } from '@/app/pages/theming/doc/styled/component-doc';
import { DarkModeDoc } from '@/app/pages/theming/doc/styled/darkmode-doc';
import { DefinePresetDoc } from '@/app/pages/theming/doc/styled/definepreset-doc';
import { DtDoc } from '@/app/pages/theming/doc/styled/dt-doc';
import { ExtendDoc } from '@/app/pages/theming/doc/styled/extend-doc';
import { FocusRingDoc } from '@/app/pages/theming/doc/styled/focusring-doc';
import { FontDoc } from '@/app/pages/theming/doc/styled/font-doc';
import { FormsDoc } from '@/app/pages/theming/doc/styled/forms-doc';
import { NoirDoc } from '@/app/pages/theming/doc/styled/noir-doc';
import { OptionsDoc } from '@/app/pages/theming/doc/styled/options-doc';
import { PaletteDoc } from '@/app/pages/theming/doc/styled/palette-doc';
import { PresetsDoc } from '@/app/pages/theming/doc/styled/presets-doc';
import { PrimaryDoc } from '@/app/pages/theming/doc/styled/primary-doc';
import { ResetDoc } from '@/app/pages/theming/doc/styled/reset-doc';
import { ScaleDoc } from '@/app/pages/theming/doc/styled/scale-doc';
import { ScopedTokensDoc } from '@/app/pages/theming/doc/styled/scopedtokens-doc';
import { SpecificityDoc } from '@/app/pages/theming/doc/styled/specificity-doc';
import { SurfaceDoc } from '@/app/pages/theming/doc/styled/surface-doc';
import { ThemeDoc } from '@/app/pages/theming/doc/styled/theme-doc';
import { UpdatePresetDoc } from '@/app/pages/theming/doc/styled/updatepreset-doc';
import { UpdatePrimaryPaletteDoc } from '@/app/pages/theming/doc/styled/updateprimarypalette-doc';
import { UpdateSurfacePaletteDoc } from '@/app/pages/theming/doc/styled/updatesurfacepalette-doc';
import { UsePresetDoc } from '@/app/pages/theming/doc/styled/usepreset-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Styled Mode" header="Styled Mode" description="Choose from a variety of pre-styled themes or develop your own." [docs]="docs" docType="page"></app-doc>`,
    imports: [AppDoc],
    standalone: true
})
export class ThemingStyledDemo {
    docs = [
        {
            id: 'architecture',
            label: 'Architecture',
            component: ArchitectureDoc
        },
        {
            id: 'configuration',
            label: 'Configuration API',
            children: [
                {
                    id: 'theme',
                    label: 'Theme',
                    component: ThemeDoc
                },
                {
                    id: 'options',
                    label: 'Options',
                    component: OptionsDoc
                }
            ]
        },
        {
            id: 'presets',
            label: 'Presets',
            component: PresetsDoc
        },
        {
            id: 'reserved',
            label: 'Reserved Keys',
            component: ReversedKeysDoc
        },
        {
            id: 'colors',
            label: 'Colors',
            component: ColorsDoc
        },
        {
            id: 'darkmode',
            label: 'Dark Mode',
            component: DarkModeDoc
        },
        {
            id: 'customization',
            label: 'Customization',
            children: [
                {
                    id: 'definepreset',
                    label: 'definePreset',
                    component: DefinePresetDoc
                },
                {
                    id: 'colorscheme',
                    label: 'Color Scheme',
                    component: ColorSchemeDoc
                },
                {
                    id: 'primary',
                    label: 'Primary',
                    component: PrimaryDoc
                },
                {
                    id: 'surface',
                    label: 'Surface',
                    component: SurfaceDoc
                },
                {
                    id: 'noir',
                    label: 'Noir',
                    component: NoirDoc
                },
                {
                    id: 'font',
                    label: 'Font',
                    component: FontDoc
                },
                {
                    id: 'forms',
                    label: 'Forms',
                    component: FormsDoc
                },
                {
                    id: 'focusring',
                    label: 'Focus Ring',
                    component: FocusRingDoc
                },
                {
                    id: 'component',
                    label: 'Component',
                    component: ComponentDoc
                },
                {
                    id: 'extend',
                    label: 'Extend',
                    component: ExtendDoc
                }
            ]
        },
        {
            id: 'scopedtokens',
            label: 'Scoped Tokens',
            component: ScopedTokensDoc
        },
        {
            id: 'utils',
            label: 'Utils',
            children: [
                {
                    id: 'usepreset',
                    label: 'usePreset',
                    component: UsePresetDoc
                },
                {
                    id: 'updatepreset',
                    label: 'updatePreset',
                    component: UpdatePresetDoc
                },
                {
                    id: 'updateprimarypalette',
                    label: 'updatePrimaryPalette',
                    component: UpdatePrimaryPaletteDoc
                },
                {
                    id: 'updatesurfacepalette',
                    label: 'updateSurfacePalette',
                    component: UpdateSurfacePaletteDoc
                },
                {
                    id: 'dt',
                    label: '$dt',
                    component: DtDoc
                },
                {
                    id: 'Palette',
                    label: 'palette',
                    component: PaletteDoc
                }
            ]
        },
        {
            id: 'csslayer',
            label: 'CSS Layer',
            children: [
                {
                    id: 'specificity',
                    label: 'Specificity',
                    component: SpecificityDoc
                },
                {
                    id: 'reset',
                    label: 'Reset',
                    component: ResetDoc
                }
            ]
        },
        {
            id: 'scale',
            label: 'Scale',
            component: ScaleDoc
        }
    ];
}
