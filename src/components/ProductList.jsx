// Shows products as cards: image, name, price, quantity, subtotal.
// Includes buttons: add to cart (conditional) and +/- quantity.

import ProductCard from "./ProductCard";

export default function ProductList({ products, onChangeQty, onView }) {
  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onChangeQty={onChangeQty}
          onView={onView}
        />
      ))}
    </div>
  );
}