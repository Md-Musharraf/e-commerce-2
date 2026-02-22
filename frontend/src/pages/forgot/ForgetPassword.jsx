import "./forgetPassword.css";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { generateOtp, verifyGeneretedOtp } from "../../redux/features/userSlice";

const ForgetPassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isHide } = useSelector((state) => state.user);
  const { register, handleSubmit } = useForm();

  const getOtp = (data) => {
    dispatch(generateOtp(data.email));
  };

  const verifyOtp = (data) => {
    dispatch(verifyGeneretedOtp(data))
      .unwrap()
      .then(() => {
        navigate("/update-password");
      })
      .catch((err) => {
        console.log("Verify decline", err);
      });
  };

  return (
    <div className="forget-password">
      <div className="forger-password-input">
        <form>
          <div className="email-input">
            <input
              {...register("email", { required: true })}
              type="text"
              placeholder="Enter your email"
            />

            <button
              onClick={handleSubmit(getOtp)}
              type="submit"
              className="get-otp"
            >
              Get otp
            </button>
          </div>

          <div className="otp-input">
            {isHide ? (
              <></>
            ) : (
              <>
                {" "}
                <input
                  {...register("otp", { required: true })}
                  type="text"
                  placeholder="Enter your OTP"
                />
                <button
                  onClick={handleSubmit(verifyOtp)}
                  type="submit"
                  className="verify-otp"
                >
                  Verify otp
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
