import { ProjectSelectionState } from "./project-selection-slice";
interface StateWithProjectSelection {
    projectSelection: ProjectSelectionState;
}
export declare const selectSelectedIds: (state: StateWithProjectSelection) => string[];
export declare const selectSelectedCount: (state: StateWithProjectSelection) => number;
export declare const selectSelectedIdsSet: ((state: StateWithProjectSelection) => Set<string>) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string[]) => Set<string>;
    memoizedResultFunc: ((resultFuncArgs_0: string[]) => Set<string>) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => Set<string>;
    dependencies: [(state: StateWithProjectSelection) => string[]];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import("reselect").weakMapMemoize;
    argsMemoize: typeof import("reselect").weakMapMemoize;
};
export {};
//# sourceMappingURL=project-selection-selectors.d.ts.map