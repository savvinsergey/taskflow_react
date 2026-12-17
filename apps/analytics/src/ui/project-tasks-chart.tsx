import type {Project} from "contracts";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface ProjectTasksChartProps {
  projects: readonly Project[];
  onProjectSelect: (id: Project['id']) => void;
}

export function ProjectTasksChart({ projects, onProjectSelect }: ProjectTasksChartProps) {
  if (!projects.length) {
    return <p className="analytics__empty">Нет данных для отображения</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={Math.max(300, projects.length * 44 + 40)}>
      <BarChart layout="vertical" data={projects}>
        <Bar isAnimationActive={false} dataKey="tasksCount" fill="#6156d8" name="Задачи"
             radius={[0, 6, 6, 0]} barSize={24}
             cursor="pointer"
             onClick={(_, index) => {
               const project = projects[index];

               if (project) {
                 onProjectSelect(project.id);
               }
             }}/>
        <YAxis type="category" dataKey="name" width={112} axisLine={false} tickLine={false}
          tickFormatter={(name: string) => name.length > 13 ? name.slice(0, 12) + "…" : name} />
        <XAxis type="number" allowDecimals={false} axisLine={false} tickLine={false} />
        <Tooltip cursor={{ fill: "#f3f2ff" }} />
        <CartesianGrid horizontal={false} stroke="#e3e6ef" strokeDasharray="4 4" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default ProjectTasksChart;
