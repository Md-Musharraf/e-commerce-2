import { useDispatch, useSelector } from "react-redux";
import "./home.css";
import { HashLoader } from "react-spinners";
import { addToCart } from "../../redux/features/cartSlice";

const ProductGrid = () => {
  const { value, isLoading } = useSelector((state) => state.product);
  const dispatch = useDispatch();

  // Loader ko center aur top se margin dene ke liye style
  const loaderWrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginTop: "10px", // Header se thoda niche
    minHeight: "100px", // Taki spinner ke liye jagah rahe
  };

  const cartHandler = (productId) => {
    dispatch(addToCart(productId));
  };

  return (
    <div className="store-container">
      {/* 1. Header hamesha dikhega (Hatao mat) */}
      <header className="store-header">
        <h1>Exclusive Collection</h1>
        <p>Premium pieces curated for your style</p>
      </header>

      {/* 2. Logic: Sirf product-grid wala section toggle hoga */}
      {isLoading ? (
        <div style={loaderWrapperStyle}>
          <HashLoader
            color="#FFFDD0"
            size={60}
          />
        </div>
      ) : (
        <div className="product-grid">
          {value &&
            value.map((product, index) => (
              <div
                className="product-card"
                key={product.id || index}
              >
                <div className="image-wrapper">
                  <img
                    src={product.image}
                    alt={product.title}
                  />
                  <span className="category-tag">{product.category}</span>
                </div>

                <div className="card-content">
                  <div className="rating">
                    <span className="star">★</span>
                    {product.rating?.rate}
                    <span className="count">({product.rating?.count})</span>
                  </div>
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-desc">{product.description}</p>

                  <div className="card-footer">
                    <span className="price">${product.price}</span>
                    <button
                      onClick={() => cartHandler(product._id)}
                      className="add-btn"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
