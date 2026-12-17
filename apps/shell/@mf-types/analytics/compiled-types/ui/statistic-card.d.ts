interface StatisticCardProps {
    title: string;
    value: number;
    variant: 'default' | 'success' | 'warning' | 'info';
}
export declare function StatisticCard({ title, value, variant }: StatisticCardProps): import("react").JSX.Element;
export default StatisticCard;
