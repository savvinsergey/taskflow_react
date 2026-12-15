interface ProjectsSelectionToolbarProps {
    selectedCount: number;
    hasVisibleProjects: boolean;
    allVisibleSelected: boolean;
    hasHiddenSelection: boolean;
    canArchive: boolean;
    onToggleAllVisible: () => void;
    onClearSelection: () => void;
    onArchiveSelected: () => void;
}
export declare function ProjectsSelectionToolbar({ selectedCount, hasVisibleProjects, allVisibleSelected, canArchive, hasHiddenSelection, onToggleAllVisible, onClearSelection, onArchiveSelected }: ProjectsSelectionToolbarProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=projects-selection-toolbar.d.ts.map