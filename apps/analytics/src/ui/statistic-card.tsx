interface StatisticCardProps {
  title: string;
  value: number;
  variant: 'default' | 'success' | 'warning' | 'info';
}

export function StatisticCard({ title, value, variant }: StatisticCardProps) {
  return (
    <article className={`statistic-card statistic-card--${variant}`}>
      <h3 className="statistic-card__title">{title}</h3>
      <p className="statistic-card__value">{value}</p>
    </article>
  );
}

export default StatisticCard;
