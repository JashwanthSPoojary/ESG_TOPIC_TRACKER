import { useEffect, type ReactNode } from "react";
import "./ModalWrapper.scss";
import { IoMdClose } from "react-icons/io";

interface ModalWrapperProp {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const ModalWrapper = ({ isOpen, onClose, children }: ModalWrapperProp) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (!isOpen) {
      document.body.style.overflow = "";
    } else {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <div
      className="backdrop-layer"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-content">
        <span className="close-icon" onClick={onClose}>
          <IoMdClose />
        </span>
        <div className="modal-form">{children}</div>
      </div>
    </div>
  );
};

export default ModalWrapper;
