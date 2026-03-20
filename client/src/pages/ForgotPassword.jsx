import { React, useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../services/authService";
import InputField from "../components/common/InputField";
import Button from "../components/common/Button";
import lockImg from "../assets/lock.png";
import backImg from "../assets/back.png";
import { validateForgotPassword } from "../utils/validators";
import Loader from "../components/common/Loader";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForgotPassword(email);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      const { data } = await forgotPassword({ email });
      setMessage(data.message);
    } catch {
      setMessage("Something went wrong");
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
        <div className="flex flex-row align-middle">
          <Link to="/login">
            <img
              className="w-6 h-6 cursor-pointer invert brightness-0"
              src={backImg}
              alt=""
            />
          </Link>
          <img
            className="ms-25 w-10 h-10 invert brightness-0"
            src={lockImg}
            alt=""
          />
        </div>
        <h1 className="py-3 text-2xl font-bold text-center">Forgot Password</h1>

        <div className="flex flex-col">
          <InputField
            label="E-mail"
            type="email"
            placeholder="Enter your Email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
        </div>

        <div className="text-center">
          {loading ? <Loader /> : <Button text="Send" loading={loading} />}
        </div>
        {message && <p className="mt-3 text-sm text-green-300">{message}</p>}
      </form>
    </div>
  );
};

export default ForgotPassword;
