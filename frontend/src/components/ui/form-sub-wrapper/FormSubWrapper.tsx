import type { ReactNode } from "react";
import { IoMdClose } from "react-icons/io";
import "./FormSubWrapper.scss";

const FormSubWrapper = ({
  heading,
  onCancelAddElements,
  children,
  index,
  isClosable,
}: {
  heading: string;
  onCancelAddElements: (index:number) => void;
  children: ReactNode;
  index: number;
  isClosable?: boolean;
}) => {
  return (
    <div className="framework-references-form">
      <div className="framework-references-heading">
        <h4>{heading} {index + 1}</h4>
        {isClosable && (
          <span onClick={()=>onCancelAddElements(index)}>
            <IoMdClose />
          </span>
        )}
      </div>
      <div className="framework-references-inputs">
        {children}
      </div>
    </div>
  );
};

export default FormSubWrapper;
