import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import registImg from "../assets/Register.png";
import InputField from "../components/common/InputField";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import { validateRegister } from "../utils/validators";
import { registerUser } from "../services/authService";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const Register = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
    password2: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setformData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateRegister(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      const response = await registerUser(formData);
      login(response.data);
      navigate("/chat");
    } catch {
      setErrors({ general: "Registeration failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="glass rounded-2xl h-fit w-80 mx-auto p-4 text-white"
      >
        <div>
          <img
            className="mx-auto w-11 h-10 invert brightness-0"
            src={registImg}
            alt=""
          />
          <h1 className="py-3 text-2xl font-bold text-center">Sign Up</h1>
          {errors.general && (
            <p className="text-red-400 text-sm mb-3">{errors.general}</p>
          )}
        </div>

        <div>
          <InputField
            label="Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />

          <InputField
            label="E-mail"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />

          <InputField
            label="Conform Password"
            type="password"
            name="password2"
            value={formData.password2}
            onChange={handleChange}
            error={errors.password2}
          />
        </div>

        <div className="text-center">
          {loading ? (
            <Loader />
          ) : (
            <Button type="submit" text="Register" loading={loading} />
          )}

          <p className="py-3">
            I already have an account{" "}
            <a
              className="text-blue-200 hover:underline duration-500"
              href="/login"
            >
              Login
            </a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
