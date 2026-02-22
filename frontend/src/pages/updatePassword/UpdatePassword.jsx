import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./updatePassword.css";
import { useDispatch } from "react-redux";
import { updatePassword } from "../../redux/features/userSlice";

const UpdatePassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(updatePassword(data))
      .unwrap()
      .then(() => {
        navigate("/login");
      })
      .catch((err) => {
        console.log("Update password decline", err);
      });
    // navigate("/login");
  };

  return (
    <div className="update-password-container">
      <div className="update-card">
        <h2>Reset Password</h2>
        <p className="subtitle">Enter your new secure password below.</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group">
            <label>New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            {errors.password && <span>{errors.password.message}</span>}
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (val) => {
                  if (watch("password") !== val) {
                    return "Your passwords do not match";
                  }
                },
              })}
            />
            {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
          </div>

          <button
            type="submit"
            className="update-btn"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePassword;
