import type { ComponentType, ReactNode, SVGProps } from "react";
import "./FormWrapper.scss";
import Button from "../button/Button";
const FormWrapper = ({
  heading,
  children,
  buttonName,
  isButton,
  onAdd,
  Icon,
}: {
  heading: string;
  children: ReactNode;
  buttonName?: string;
  isButton?: boolean;
  onAdd?: () => void;
  Icon?: ComponentType<SVGProps<SVGSVGElement>>;
}) => {
  return (
    <div className="create-topic-basic-form">
      {isButton ? (
        <div className="create-topic-basic-form-heading">
          <h3>{heading}</h3>
          <Button buttonName={buttonName} onDo={onAdd} Icon={Icon} />
        </div>
      ) : (
        <div className="create-topic-basic-form-heading-v2">
          <h3>{heading}</h3>
        </div>
      )}
      <div className="create-topic-basic-form-inputs">{children}</div>
    </div>
  );
};

export default FormWrapper;
