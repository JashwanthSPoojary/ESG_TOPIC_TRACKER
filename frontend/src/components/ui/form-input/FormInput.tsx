import "./FormInput.scss";
const FormInput = ({
  labelName,
  placeholder,
  inputValue,
  onChange,
  name,
  inputRef
}: {
  name: string;
  labelName: string;
  placeholder: string;
  inputValue: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputRef?: React.RefObject<HTMLInputElement | null>
}) => {
  return (
    <div className="form-input">
      <label htmlFor={labelName}>{labelName}</label>
      <input
      ref={inputRef}
        name={name}
        id={labelName}
        type="text"
        value={inputValue}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
};

export default FormInput;
