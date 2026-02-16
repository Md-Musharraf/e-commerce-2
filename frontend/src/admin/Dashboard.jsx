import "./dashboard.css";
import { useForm } from "react-hook-form";

const Dashboard = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      rating: { rate: 0, count: 0 },
    },
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Product added successfully!");
  };

  return (
    <div className="admin-dashboard">
      <main className="admin-content">
        <h2>Add New Product</h2>
        <form
          className="product-form"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Title */}
          <div className="form-group">
            <label>Product Title</label>
            <input
              {...register("title", { required: "Title is required" })}
              placeholder="e.g. Mens Casual Slim Fit"
            />
            {errors.title && <p className="error-msg">{errors.title.message}</p>}
          </div>

          {/* Price & Category Row */}
          <div style={{ display: "flex", gap: "1rem" }}>
            <div
              className="form-group"
              style={{ flex: 1 }}
            >
              <label>Price ($)</label>
              <input
                type="number"
                step="0.01"
                {...register("price", { required: "Price is required" })}
              />
            </div>
            <div
              className="form-group"
              style={{ flex: 1 }}
            >
              <label>Category</label>
              <select {...register("category")}>
                <option value="men's clothing">Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelery</option>
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div className="form-group">
            <label>Image URL</label>
            <input
              {...register("image", { required: "Image link is required" })}
              placeholder="https://fakestoreapi.com/img/..."
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="4"
              {...register("description", { required: "Description is required" })}
            />
          </div>

          {/* Nested Rating Fields */}
          <div style={{ display: "flex", gap: "1rem" }}>
            <div
              className="form-group"
              style={{ flex: 1 }}
            >
              <label>Initial Rating</label>
              <input
                type="number"
                step="0.1"
                {...register("rating.rate")}
              />
            </div>
            <div
              className="form-group"
              style={{ flex: 1 }}
            >
              <label>Review Count</label>
              <input
                type="number"
                {...register("rating.count")}
              />
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Save Product
          </button>
        </form>
      </main>
    </div>
  );
};

export default Dashboard;
