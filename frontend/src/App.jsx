import { useEffect } from "react";
import "./App.css";
import Nav from "./pages/navbar/Nav";
import Mainroute from "./router/Mainroute";
import { ToastContainer } from "react-toastify";
import { fetchProduct } from "./redux/features/productSlice";
import { useDispatch } from "react-redux";
import { getUser } from "./redux/features/userSlice";
import { getCart } from "./redux/features/cartSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProduct());
    dispatch(getUser());
    dispatch(getCart());
  }, []);

  return (
    <div>
      <Nav />
      <Mainroute />
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
    </div>
  );
};

export default App;
