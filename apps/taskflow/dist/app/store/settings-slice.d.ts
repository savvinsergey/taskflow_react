export type Theme = 'light' | 'dark';
export interface SettingsState {
    theme: Theme;
}
export declare const themeToggled: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"settings/themeToggled">, themeSet: import("@reduxjs/toolkit").ActionCreatorWithPayload<Theme, "settings/themeSet">;
export declare const settingsReducer: import("redux").Reducer<SettingsState>;
//# sourceMappingURL=settings-slice.d.ts.map