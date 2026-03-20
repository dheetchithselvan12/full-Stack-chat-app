import { React, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import lockImg from "../assets/lock.png";
import { valiateResetPassword } from "../utils/validators";
import { resetPassword } from "../services/authService";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const [formData, setformData] = useState({
    password: "",
    password2: "",
  });

  const handleChange = (e) => {
    console.log(e.target.value);

    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = valiateResetPassword(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      const { data } = await resetPassword(token, {
        password: formData.password,
      });
      setMessage(data.message);
      navigate("/login");
    } catch {
      setMessage("Reset failed");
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
            src={lockImg}
            alt=""
          />
          <h1 className="py-3 text-2xl font-bold text-center">
            Reset Password
          </h1>
        </div>

        <div className="flex flex-col">
          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your New password"
            error={errors.password}
          />

          <InputField
            label="Confirm Password"
            type="password"
            name="password2"
            value={formData.password2}
            onChange={handleChange}
            placeholder="Re-Enter again"
            error={errors.password2}
          />
        </div>

        <div className="text-center">
          {loading ? (
            <Loader />
          ) : (
            <Button text="Update Password" loading={loading} />
          )}

          {message && <p className="mt-3 text-sm text-green-600">{message}</p>}

          <p className="py-3">
            I already have an account{" "}
            <a
              className="text-blue-200 hover:underline duration-500 transition ease-in-out"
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

export default ResetPassword;
