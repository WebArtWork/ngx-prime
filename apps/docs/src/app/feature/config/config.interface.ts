export interface AppState {
    preset: string;
    primary: string;
    surface: string | null;
    darkTheme: boolean;
    menuActive: boolean;
    RTL: boolean;
}

export interface MenuItem {
    name: string;
    icon?: string;
    badge?: string;
    children?: MenuItem[];
    routerLink?: string;
    href?: string;
}
