import "./FormSelect.scss";
interface Option {
  label: string;
  value: string;
}

interface FormSelectProps {
  labelName: string;
  name: string;
  options: Option[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const FormSelect = ({
  labelName,
  name,
  options,
  value,
  onChange,
}: FormSelectProps) => {
  return (
    <div className="form-select">
      <label htmlFor={name}>{labelName}</label>
      <select
        id={name}
        name={name}
        value={value?value:""}
        onChange={onChange}
        defaultValue=""
      >
        <option value="" disabled>
          Select {labelName}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FormSelect;
