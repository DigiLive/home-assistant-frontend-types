import type { Connection } from "home-assistant-js-websocket";
export interface ThemeVars {
    "primary-color": string;
    "text-primary-color": string;
    "accent-color": string;
    [key: string]: string;
}
export type Theme = ThemeVars & {
    modes?: {
        light?: ThemeVars;
        dark?: ThemeVars;
    };
};
export interface Themes {
    default_theme: string;
    default_dark_theme?: string | null;
    themes: Record<string, Theme>;
    darkMode: boolean;
    theme: string;
}
export declare const subscribeThemes: (conn: Connection, onChange: (themes: Themes) => void) => import("home-assistant-js-websocket").UnsubscribeFunc;
/** `none`: the theme has no modes and fixed colors, applied on the light base. */
export type ThemeModeSupport = "both" | "light" | "dark" | "none";
export declare const getThemeModeSupport: (theme: Theme) => ThemeModeSupport;
export declare const getThemeVariables: (theme: Theme, darkMode: boolean) => Partial<ThemeVars>;
/** Setting any primary palette key counts as setting the primary color. */
export declare const themeDefinesColor: (themeVariables: Partial<ThemeVars>, color: "primary" | "accent") => boolean;
export declare const themeDefinesPrimaryPalette: (themeVariables: Partial<ThemeVars>) => boolean;
