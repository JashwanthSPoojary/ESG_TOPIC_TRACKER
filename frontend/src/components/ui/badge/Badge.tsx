import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import "./Badge.scss";

const Badge = ({
  name,
  color,
  Icon,
}: {
  name: string;
  color?: string;
  Icon?: ComponentType<SVGProps<SVGSVGElement>>;
}) => {
  const [picColor,setPickColor] = useState<string|undefined>(color);
  useEffect(()=>{
    switch (name){
      case "E":
        setPickColor("green")
        break;
      case "S":
        setPickColor("blue")
        break;
      case "G":
        setPickColor("purple")
        break
      default:
        setPickColor(color);
    }
  },[name])
  return (
    <>
      {Icon ? (
        <div className={`badge-icon ${picColor}`}><Icon/>{name}</div>
      ) : (
        <div className={`badge ${picColor}`}>{name}</div>
      )}
    </>
  );
};

export default Badge;
