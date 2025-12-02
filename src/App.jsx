import { useState, useMemo } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { defaultProducts } from "./data";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import AddProduct from "./components/AddProduct";
import "./app.css";

function App() {
  // Products live here so all pages share the same data.
  const [products, setProducts] = useState(defaultProducts);
  const [categoryFilter, setCategoryFilter] = useState(""); // "" = all
  const [search, setSearch] = useState("");

  // Update quantity by product id (increase or decrease).
  const changeQuantity = (id, delta) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, quantity: Math.max(0, (p.quantity || 0) + delta) }
          : p
      )
    );
  };

  // Subtotal per product = price × quantity.
  // Overall total = sum of all product subtotals.
  const overallTotal = useMemo(() => {
    return products.reduce((sum, p) => sum + p.price * (p.quantity || 0), 0);
  }, [products]);

  // Add a new product (validated in AddProduct).
  const addProduct = (newProduct) => {
    setProducts(prev => [...prev, newProduct]);
  };

  // Filter + search for product list page.
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => (categoryFilter ? p.category === categoryFilter : true))
      .filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
  }, [products, categoryFilter, search]);

  const categories = ["Outside Plant", "Inside Plant"];
  const navigate = useNavigate();

  return (
    <div className="container">
      <header className="header">
        <h1>Plant Shop</h1>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/add">Add Product</Link>
        </nav>
      </header>

      <div className="toolbar">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search product name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="totals">
          <span><strong>Total:</strong> ₱{overallTotal.toFixed(2)}</span>
        </div>
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <ProductList
              products={filteredProducts}
              onChangeQty={changeQuantity}
              onView={(id) => navigate(`/product/${id}`)}
            />
          }
        />
        <Route
          path="/product/:id"
          element={<ProductDetail products={products} />}
        />
        <Route
          path="/add"
          element={<AddProduct onAdd={addProduct} />}
        />
      </Routes>
    </div>
  );
}

export default App;