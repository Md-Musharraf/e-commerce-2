import { useForm } from "react-hook-form";
import "./login.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../redux/features/userSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (formData) => {
    dispatch(loginUser(formData)).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        navigate("/");
      }
    });
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-card">
        <div className="header-section">
          <h2>Welcome Back</h2>
          <p>Sign in to continue your journey.</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="form-body"
        >
          {/* Email Field */}
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="alex@example.com"
              className={errors.email ? "error" : ""}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Please enter a valid email",
                },
              })}
            />
            {errors.email && <span className="error-hint">{errors.email.message}</span>}
          </div>

          {/* Password Field */}
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className={errors.password ? "error" : ""}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Min 6 characters" },
              })}
            />
            {errors.password && <span className="error-hint">{errors.password.message}</span>}
          </div>

          <div className="form-options">
            <div className="remember-me">
              <input
                type="checkbox"
                id="remember"
                {...register("rememberMe")}
              />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a
              href="/forget-password"
              className="forgot-link"
            >
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Sign In
          </button>
        </form>

        <p className="footer-text">
          New here? <a href="/register">Create an account</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
