import Badge from "../badge/Badge";
import "./MiniCard.scss"

const MiniCard = ({badgeName,name,subName}:{badgeName:string,name:string,subName:string}) => {
  return (
    <div className="mini-card">
      <Badge name={badgeName} color="transparent" />
      <div className="mini-card-p1">
        <span className="mini-card-p1-r1">{name}</span>
        <span className="mini-card-p1-r2">- {subName}</span>
      </div>
    </div>
  );
};

export default MiniCard;
