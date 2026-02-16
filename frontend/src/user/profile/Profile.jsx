import { FiUser, FiMail, FiLock, FiBell, FiCamera, FiCheckCircle, FiLogOut } from "react-icons/fi";
import "./profile.scss";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userLogout } from "../../redux/features/userSlice";

const Profile = () => {
  const user = useSelector((state) => state.user.value);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = () => {
    dispatch(userLogout()).then((result) => {
      if (result.meta.requestStatus === "fulfilled") {
        navigate("/login");
      }
    });
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-container">
        {/* Sidebar Navigation */}
        <aside className="profile-sidebar">
          <div className="user-info">
            <div className="avatar-wrapper">
              <img
                src="https://ui-avatars.com/api/?name=User&background=764ba2&color=fff"
                alt="User"
              />
              <button className="edit-avatar">
                <FiCamera />
              </button>
            </div>
            <h3>{user ? user.name : "name"}</h3>
            <p>Member since 2024</p>
          </div>

          <nav className="side-nav">
            <button className="nav-btn active">
              <FiUser /> Account
            </button>
            <button className="nav-btn">
              <FiLock /> Security
            </button>
            <button className="nav-btn">
              <FiBell /> Notifications
            </button>
            <button
              onClick={() => logoutHandler()}
              className="nav-btn"
            >
              <FiLogOut /> Log out
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="profile-content">
          <div className="content-header">
            <h2>Account Settings</h2>
            <p>Update your personal information and preferences.</p>
          </div>

          <form className="profile-form">
            <div className="form-grid">
              <div className="input-group">
                <label>Full Name</label>
                <div className="input-with-icon">
                  <FiUser className="icon" />
                  <input
                    type="text"
                    placeholder="Alex Rivera"
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <div className="input-with-icon">
                  <FiMail className="icon" />
                  <input
                    type="email"
                    placeholder="alex@example.com"
                  />
                </div>
              </div>
            </div>

            <div className="input-group">
              <label>Bio</label>
              <textarea placeholder="Tell us about yourself..."></textarea>
            </div>

            <div className="verification-status">
              <FiCheckCircle className="status-icon" />
              <span>Email Verified</span>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="save-btn"
              >
                Save Changes
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default Profile;
