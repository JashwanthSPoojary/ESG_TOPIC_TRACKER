import { LuCircleCheck, LuFilter, LuSettings, LuTarget } from "react-icons/lu";
import AppStats from "../app-stats/AppStats";
import "./AppStatistics.scss"
interface stats{
    totalTopic: number;
    totalSubtopics: number;
    totalFrameworkReferences: number;
}

interface AppStatisticsProps{
  stats:stats
}

const AppStatistics = ({stats}:AppStatisticsProps) => {
  return (
    <div className="app-stats">
      <AppStats
        className="green"
        name="Total Topics"
        count={stats.totalTopic}
        Icon={LuCircleCheck}
      />
      <AppStats
        className="blue"
        name="Configured"
        count={1}
        Icon={LuSettings}
      />
      <AppStats
        className="purple"
        name="Total Subtopics"
        count={stats.totalSubtopics}
        Icon={LuTarget}
      />
      <AppStats
        className="orange"
        name="Active Frameworks"
        count={stats.totalFrameworkReferences}
        Icon={LuFilter}
      />
    </div>
  );
};

export default AppStatistics;
