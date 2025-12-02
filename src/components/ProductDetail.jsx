import { useParams, Link } from "react-router-dom";

export default function ProductDetail({ products }) {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div>
        <p>Product not found.</p>
        <Link to="/">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <img className="image-lg" src={product.image} alt={product.name} />
      <div className="info">
        <h2>{product.name}</h2>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Price:</strong> ₱{product.price}</p>
        <p><strong>Rating:</strong> {product.rating}</p>
        <p><strong>Description:</strong> {product.description}</p>
        <p><strong>Specifications:</strong> {product.specs}</p>
        <Link to="/" className="btn">Back</Link>
      </div>
    </div>
  );
}