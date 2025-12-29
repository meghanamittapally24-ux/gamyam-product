import React from "react";

const ProductCard = ({ product, onEdit }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
      <p className="text-sm mb-1"><strong>Price:</strong> ₹{product.price}</p>
      <p className="text-sm mb-1"><strong>Category:</strong> {product.category}</p>
      <p className="text-sm mb-1"><strong>Stock:</strong> {product.stock}</p>
      <p className="text-sm mb-2">{product.description}</p>
      <button
        onClick={() => onEdit(product)}
        className="edit-btn bg-orange-500 text-white hover:bg-orange-600 shadow"
      >
        Edit
      </button>
    </div>
  );
};

export default ProductCard;


