import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Simple form with required fields and validation.
// If any field is missing, show a clear message.

export default function AddProduct({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    image: "",
    name: "",
    category: "",
    description: "",
    specs: "",
    rating: "",
    price: "",
    quantity: ""
  });
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    // Validate all fields are filled
    const fields = Object.entries(form);
    const missing = fields.find(([_, v]) => String(v).trim() === "");
    if (missing) {
      setError("Please fill in all fields before submitting.");
      return;
    }

    const newProduct = {
      id: `${Date.now()}`, // simple unique id
      name: form.name,
      category: form.category,
      price: Number(form.price),
      quantity: Number(form.quantity),
      image: form.image,
      rating: Number(form.rating),
      description: form.description,
      specs: form.specs
    };

    onAdd(newProduct);          // add to list
    navigate("/");              // go back to list
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>Add New Product</h2>
      {error && <p className="error">{error}</p>}

      <label>
        Feature Image URL
        <input name="image" value={form.image} onChange={onChange} />
      </label>

      <label>
        Product Name
        <input name="name" value={form.name} onChange={onChange} />
      </label>

      <label>
        Product Category (Outside Plant / Inside Plant)
        <input name="category" value={form.category} onChange={onChange} />
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={onChange} />
      </label>

      <label>
        Product specification
        <textarea name="specs" value={form.specs} onChange={onChange} />
      </label>

      <label>
        Rating
        <input type="number" step="0.1" name="rating" value={form.rating} onChange={onChange} />
      </label>

      <label>
        Price
        <input type="number" name="price" value={form.price} onChange={onChange} />
      </label>

      <label>
        Quantity
        <input type="number" name="quantity" value={form.quantity} onChange={onChange} />
      </label>

      <div className="row">
        <button className="btn primary" type="submit">Add Product</button>
      </div>
    </form>
  );
}