import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type Theme = 'light' | 'dark';

export interface SettingsState {
  theme: Theme;
}


const initialState: SettingsState = {
  theme: 'light',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    themeToggled: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    themeSet: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
    },
  },
});

export const { themeToggled, themeSet } = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;
