import { type ComponentType, type SVGProps } from "react";
import "./Button.scss";
const Button = ({
  buttonName,
  onDo,
  Icon,
  className,
  disabled=false
}: {
  buttonName?: string;
  onDo?: () => void;
  Icon?: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
  disabled?: boolean
}) => {

  return (
    <>
      {Icon ? (
        Icon && buttonName ? (
          <button disabled={disabled} className={`button ${className} ${disabled?"disable":""}`} onClick={onDo}>
            <Icon fontSize={15} />
            <span>{buttonName}</span>
          </button>
        ) : (
          <button className={`button ${className}`} onClick={onDo}>
            <Icon fontSize={15} />
          </button>
        )
      ) : (
        <button className="button-v2" onClick={onDo}>
          <span>{buttonName}</span>
        </button>
      )}
    </>
  );
};

export default Button;
