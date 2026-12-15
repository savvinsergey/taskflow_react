import { createSelector } from '@reduxjs/toolkit';
import {ProjectSelectionState} from "./project-selection-slice";

interface StateWithProjectSelection {
  projectSelection: ProjectSelectionState;
}

export const selectSelectedIds = (state: StateWithProjectSelection) =>
  state.projectSelection.selectedIds;

export const selectSelectedCount = (state: StateWithProjectSelection) =>
  selectSelectedIds(state).length;

export const selectSelectedIdsSet = createSelector(
  [selectSelectedIds],
  (ids) => new Set(ids)
);
