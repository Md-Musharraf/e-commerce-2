import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

// Lazy imports
const Home = lazy(() => import("../pages/home/Home"));
const Login = lazy(() => import("../pages/login/Login"));
const Register = lazy(() => import("../pages/register/Register"));
const Search = lazy(() => import("../pages/search/Search"));
const Cart = lazy(() => import("../user/cart/Cart"));
const Profile = lazy(() => import("../user/profile/Profile"));
const Dashboard = lazy(() => import("../admin/Dashboard"));
const ForgetPassword = lazy(() => import("../pages/forgot/ForgetPassword"));
const UpdatePassword = lazy(() => import("../pages/updatePassword/UpdatePassword"));

const Mainroute = () => {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/search"
          element={<Search />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/admin/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/forget-password"
          element={<ForgetPassword />}
        />

        <Route
          path="/update-password"
          element={<UpdatePassword />}
        />
      </Routes>
    </Suspense>
  );
};

export default Mainroute;
