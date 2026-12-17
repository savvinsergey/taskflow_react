import './analytics.css';
import type { AnalyticsProps } from "contracts";
import {getProjectsStatistics} from "./model/get-projects-statistics";
import StatisticCard from "./ui/statistic-card";
import ProjectStatusChart from "./ui/project-status-chart";
import ProjectTasksChart from "./ui/project-tasks-chart";

export function App({ projects, onProjectSelect }: AnalyticsProps) {
  const { total, active, archived, tasksCount } = getProjectsStatistics(projects)

  return (
    <section className="analytics" data-testid="analytics">
      <header>
        <h2 className="analytics__title">Аналитика проектов</h2>
        <p className="analytics__subtitle">Статусы проектов и распределение задач</p>
      </header>

      <div className="analytics__statistics">
        <StatisticCard title="Всего проектов" value={total} variant="default" />
        <StatisticCard title="Активные" value={active} variant="success" />
        <StatisticCard title="Архивные" value={archived} variant="warning" />
        <StatisticCard title="Всего задач" value={tasksCount} variant="info" />
      </div>

      <div className="analytics__charts">
        <article className="analytics__panel">
          <h3 className="analytics__heading">Статусы проектов</h3>
          <ProjectStatusChart active={active} archived={archived} />
        </article>
        <article className="analytics__panel">
          <h3 className="analytics__heading">Задачи по проектам</h3>
          <ProjectTasksChart projects={projects} onProjectSelect={onProjectSelect} />
        </article>
      </div>

      {total > 0 && (
        <div className="analytics__choices" role="group" aria-label="Выбор проекта">
          <span>Выбрать проект</span>
          {projects.map(project => (
            <button className="analytics__choice" key={project.id} type="button"
              onClick={() => onProjectSelect(project.id)}>
              {project.name}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default App;
