import { useState } from "react";
import InputField from "../../utlis/Inputfields/InputField";
import "./Login.scss";
import { loginUser } from "../../../firebase/authService";
import { useNavigate } from "react-router-dom";
import { useStore } from "../../../app/Store";

const Login = () => {
const nagivate = useNavigate();
const {Token, setToken} = useStore()
const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
     setErrors({
      ...errors,
      [e.target.name]: undefined,
    });
  };
const validate = () => {
  let newErrors = { email: "", password: "" };
  let isValid = true;

  // 📧 Email validation
  if (!form.email) {
    newErrors.email = "Email is required";
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = "Enter a valid email address";
    isValid = false;
  }

  // 🔐 Password validation
  if (!form.password) {
    newErrors.password = "Password is required";
    isValid = false;
  } else if (form.password.length < 4) {
    newErrors.password = "Password must be at least 4 characters";
    isValid = false;
  }

  setErrors(newErrors);
  return isValid;
};

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  console.log("Form submit triggered"); // 👈 check this first

  if (!validate()) return;

  try {
    console.log("Calling Firebase...");

    const user = await loginUser(form.email, form.password);

    console.log("Login success:", user);
    setToken(JSON.stringify(user))
    localStorage.setItem("user", JSON.stringify(user));
    nagivate("/")
  } catch (error: any) {
  if (error.code === "auth/user-not-found") {
    alert("User not found");
  } else if (error.code === "auth/wrong-password") {
    alert("Wrong password");
  } else {
    alert(error.message);
  }


  }
};

console.log(form ,"sdasdasd");

  return (
    <div className="login">
      {/* LEFT SIDE */}
      <div className="login__left">
          <div className="login__inner">   

    <div className="login__brand">
      <div className="login__logo">+</div>
      <div>
        <h3>MedCore</h3>
        <span>ENTERPRISE</span>
      </div>
    </div>
    </div>

        <div className="login__content">
          <h1>
            Healthcare <br />
            intelligence <br />
            <span>reimagined.</span>
          </h1>

          <p>
            A unified platform for clinical teams to manage patients, monitor
            vitals, and make data-driven decisions at scale.
          </p>

          <div className="login__stats">
            <div>
              <h2>48k+</h2>
              <p>Active Patients</p>
            </div>
            <div>
              <h2>340</h2>
              <p>Clinicians</p>
            </div>
            <div>
              <h2>99.9%</h2>
              <p>Uptime SLA</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="login__right">
      <form className="login__form" onSubmit={handleSubmit}>
        <div className="login__wrap_icon">  <div className="login__icon">+</div></div>

          <h2>Sign in to MedCore</h2>
          <p className="login-form-sub">Enter your credentials to access the platform.</p>

          <InputField 
                    label="Work email"
          placeholder="doctor@hospital.org"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          name={"email"}

           />
          <InputField label="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          name={"password"}

 />

          <div className="login__options">
            <label>
              <input type="checkbox" /> Keep me signed in
            </label>
            <span>Forgot password?</span>
          </div>

          <button className="login__button">Sign in</button>

          <div className="login__divider">
            <span>or</span>
          </div>

          <button className="login__google">
            Continue with Google SSO
          </button>

          <p className="login__footer">
            Protected by HIPAA-compliant infrastructure.
          </p>
          </form>
      </div>
    </div>
  );
};

export default Login;