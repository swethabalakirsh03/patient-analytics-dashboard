import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./InputField.scss";

interface Props {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  name: string;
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
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="input-field">
      <label className="input-field__label">{label}</label>

      <div className="input-field__wrapper">
        <input
          type={isPassword && showPassword ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
          className={`input-field__input ${
            error ? "input-field__input--error" : ""
          }`}
        />

        {isPassword && (
          <button
            type="button"
            className="input-field__toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && <span className="input-field__error">{error}</span>}
    </div>
  );
};

export default InputField;