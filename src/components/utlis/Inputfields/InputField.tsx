import "./InputField.scss";

interface Props {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  name:string
}


const InputField = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  name,
}: Props) => {
  return (
    <div className="input-field">
      <label className="input-field__label">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        className={`input-field__input ${error ? "input-field__input--error" : ""}`}
      />

      {error && <span className="input-field__error">{error}</span>}
    </div>
  );
};

export default InputField;