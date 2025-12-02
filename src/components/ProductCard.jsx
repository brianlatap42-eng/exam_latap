export default function ProductCard({ product, onChangeQty, onView }) {
  const subtotal = product.price * (product.quantity || 0);

  return (
    <div className="card">
      <img className="image" src={product.image} alt={product.name} />
      <h3 className="name">{product.name}</h3>
      <p className="price">Price: ₱{product.price}</p>
      <p className="qty">Quantity: {product.quantity || 0}</p>
      <p className="subtotal">Subtotal: ₱{subtotal.toFixed(2)}</p>

      <div className="row">
        <button
          className="btn"
          onClick={() => onView(product.id)}
        >
          View Details
        </button>

        {/* Conditional rendering:
           The Add to Cart button is enabled only if quantity > 0. */}
        <button
          className="btn primary"
          disabled={(product.quantity || 0) === 0}
          onClick={() => alert(`${product.name} added to cart`)}
        >
          Add to Cart
        </button>
      </div>

      <div className="row">
        <button
          className="btn"
          disabled={(product.quantity || 0) === 0}
          onClick={() => onChangeQty(product.id, -1)}
        >
          −
        </button>
        <button
          className="btn"
          onClick={() => onChangeQty(product.id, 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}