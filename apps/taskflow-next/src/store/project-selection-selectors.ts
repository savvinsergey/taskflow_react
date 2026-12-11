import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';

export const selectSelectedIds = (state: RootState) =>
  state.projectSelection.selectedIds;

export const selectSelectedCount = (state: RootState) =>
  selectSelectedIds(state).length;

export const selectSelectedIdsSet = createSelector(
  [selectSelectedIds],
  (ids) => new Set(ids)
);
