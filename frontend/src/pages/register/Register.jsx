import { useForm } from "react-hook-form";
import "./register.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../redux/features/userSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (formData) => {
    dispatch(registerUser(formData)).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        navigate("/");
      }
    });
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-card">
        <div className="header-section">
          <h2>Create Account</h2>
          <p>Join our community of creators today.</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="form-body"
        >
          <div className="input-row">
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Alex Rivera"
                className={errors.name ? "error" : ""}
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && <span className="error-hint">{errors.name.message}</span>}
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="alex@example.com"
                className={errors.email ? "error" : ""}
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                })}
              />
              {errors.email && <span className="error-hint">{errors.email.message}</span>}
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className={errors.password ? "error" : ""}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Min 8 characters" },
              })}
            />
            {errors.password && <span className="error-hint">{errors.password.message}</span>}
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className={errors.confirmPassword ? "error" : ""}
              {...register("confirmPassword", {
                required: "Please confirm password",
                validate: (val) => val === password || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <span className="error-hint">{errors.confirmPassword.message}</span>
            )}
          </div>

          <div className="terms-row">
            <input
              type="checkbox"
              id="terms"
              {...register("terms", { required: true })}
            />
            <label htmlFor="terms">
              I agree to the <span>Terms of Service</span>
            </label>
          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Get Started
          </button>
        </form>

        <p className="footer-text">
          Already a member? <a href="/login">Sign In</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
