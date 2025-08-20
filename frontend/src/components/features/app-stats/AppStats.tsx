import type { ComponentType, SVGProps } from "react";
import "./AppStats.scss"
const AppStats = ({name,count,Icon,className}:{name:string;count:number;Icon: ComponentType<SVGProps<SVGSVGElement>>;className:string}) => {
  return (
    <div className="app-stats-item">
      <div className="app-stats-item-layer">
        <div className="app-stats-item-left">
          <p className="app-stats-item-left-p1">{name}</p>
          <p className="app-stats-item-left-p2">{count}</p>
        </div>
        <div className={`app-stats-item-right ${className}`}>
          <Icon color={className} />
        </div>
      </div>
    </div>
  );
};

export default AppStats;
