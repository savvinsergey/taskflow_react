import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Project } from '../../../entities/project';

export interface ProjectSelectionState {
  selectedIds: Project['id'][];
}

const initialState: ProjectSelectionState = {
  selectedIds: [],
};

const projectSelectionSlice = createSlice({
  name: 'project-selection',
  initialState,
  reducers: {
    projectSelectionToggled: (state, action: PayloadAction<Project['id']>) => {
      state.selectedIds = state.selectedIds.includes(action.payload)
        ? state.selectedIds.filter(id => id !== action.payload)
        : [...state.selectedIds, action.payload];
    },
    visibleProjectsSelected: (state, action: PayloadAction<Project['id'][]>) => {
      const ids = action.payload;
      state.selectedIds = [...new Set([...ids, ...action.payload])];
    },
    visibleProjectsDeselected: (state, action: PayloadAction<Project['id'][]>) => {
      const ids = action.payload;
      state.selectedIds = state.selectedIds.filter(id => !ids.includes(id))
    },
    projectSelectionCleared: (state) => {
      state.selectedIds = [];
    },
  },
});

export const {
  projectSelectionToggled,
  visibleProjectsSelected,
  visibleProjectsDeselected,
  projectSelectionCleared
} = projectSelectionSlice.actions;
export const projectSelectionReducer = projectSelectionSlice.reducer;
