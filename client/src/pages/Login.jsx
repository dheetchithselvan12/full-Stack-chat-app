import React, { useState } from "react";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import loginImg from "../assets/login.png";

import { validateLogin } from "../utils/validators";
import { loginuser } from "../services/authService";

import InputField from "../components/common/InputField";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLogin(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      const response = await loginuser(formData);
      login(response.data);
      console.log(response.data);
      navigate("/chat");
    } catch {
      setErrors({ general: "Invalid email or password" });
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
            className="mx-auto w-10 h-10 invert brightness-0"
            src={loginImg}
            alt=""
          />
          <h1 className="py-3 text-2xl font-bold text-center">Login</h1>
          {errors.general && (
            <p className="text-red-400 text-sm mb-3">{errors.general}</p>
          )}
        </div>

        <div className="flex flex-col">
          <InputField
            id="email"
            label="E-mail"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <InputField
            id="password"
            label="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />
        </div>

        <p className="text-end font-light my-2 hover:text-blue-200 cursor-pointer duration-300">
          <Link to="/forgot-password">Forget Password?</Link>
        </p>

        <div className="text-center">
          {loading ? (
            <Loader />
          ) : (
            <Button type="submit" text="Login" loading={loading} />
          )}

          <p className="py-3">
            Don't have an account?{" "}
            <a
              className="text-blue-200 hover:underline duration-500 transition ease-in-out"
              href="/signup"
            >
              Sign Up
            </a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
