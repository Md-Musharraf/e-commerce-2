import { Route, Routes } from "react-router-dom";
import Home from "../pages/home/Home";
import Login from "../pages/login/Login";
import Register from "../pages/register/Register";
import Search from "../pages/search/Search";
import Cart from "../user/cart/Cart";
import Profile from "../user/profile/Profile";
import Dashboard from "../admin/Dashboard";

const Mainroute = () => {
  return (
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
    </Routes>
  );
};

export default Mainroute;
