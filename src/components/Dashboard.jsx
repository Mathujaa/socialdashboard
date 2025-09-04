import StatCard from "./Stats";
import AnalyticsChart from "./AnalyticsChart";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <StatCard title="Followers" value="12,450" change="+3.4%" />
      <StatCard title="Likes" value="8,230" change="+1.8%" />
      <StatCard title="Comments" value="1,024" change="+2.1%" />
      <StatCard title="Shares" value="642" change="-0.5%" />
      <div className="col-span-1 md:col-span-2">
        <AnalyticsChart />
      </div>
    </div>
  );
}
