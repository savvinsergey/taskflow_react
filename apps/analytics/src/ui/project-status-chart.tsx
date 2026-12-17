import {Legend, Pie, PieChart, ResponsiveContainer, Tooltip} from "recharts";

interface ProjectStatusChartProps {
  active: number;
  archived: number;
}

export function ProjectStatusChart({ active, archived }: ProjectStatusChartProps) {
  const data = [
    {
      name: 'Активные',
      value: active,
      fill: '#0a947c',
    },
    {
      name: 'Архивные',
      value: archived,
      fill: '#ea982c',
    },
  ];

  if (active + archived === 0) {
    return <p className="analytics__empty">Нет данных для отображения</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          isAnimationActive={false}
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius="63%"
          paddingAngle={3}
          cornerRadius={5}
          outerRadius="86%"
        />
        <Tooltip />
        <Legend iconType="circle" iconSize={9} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default ProjectStatusChart;
