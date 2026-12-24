import { Fragment, useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { Project } from '../../../entities/project';

interface ProjectsGridProps {
  projects: readonly Project[];
  emptyMessage: string;
  renderProject: (project: Project) => ReactNode;
}

const MIN_CARD_WIDTH = 320;
const GAP = 16;
const MAX_COLUMNS = 3;

function getColumnCount(width: number) {
  const count = Math.floor((width + GAP) / (MIN_CARD_WIDTH + GAP));
  return Math.max(1, Math.min(MAX_COLUMNS, count));
}

export function ProjectsGrid({
 projects,
 emptyMessage,
 renderProject,
}: ProjectsGridProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(1);

  const observeGrid = useCallback((element: HTMLDivElement | null) => {
    if (!element) return;

    const columnsCount = getColumnCount(element.getBoundingClientRect().width)
    setColumns(columnsCount);

    const observer = new ResizeObserver(([entry]) => {
      const columnsCount = getColumnCount(entry.contentRect.width);
      setColumns(columnsCount);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const rowCount = Math.ceil(projects.length / columns);

  const virtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 280,
    overscan: 5,
    gap: GAP,
  });

  useLayoutEffect(() => {
    virtualizer.measure();
  }, [columns, virtualizer]);

  if (!projects.length) {
    return (
      <p className="projects-page__empty">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div
      ref={parentRef}
      className="projects-page__grid"
    >
      <div
        ref={observeGrid}
        className="projects-page__grid-content"
        style={{ height: virtualizer.getTotalSize() }}
      >
        {virtualizer.getVirtualItems().map((row) => {
          const startIndex = row.index * columns;
          const rowProjects = projects.slice(
            startIndex,
            startIndex + columns
          );

          return (
            <div
              key={row.key}
              data-index={row.index}
              ref={virtualizer.measureElement}
              className="projects-page__grid-row"
              style={{
                transform: `translateY(${row.start}px)`,
                columnGap: GAP,
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              }}
            >
              {rowProjects.map((project) => (
                <Fragment key={project.id}>
                  {renderProject(project)}
                </Fragment>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
