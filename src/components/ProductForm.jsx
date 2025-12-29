import React, { useState, useEffect } from "react";

const ProductForm = ({ product, onSave, onCancel }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });

  useEffect(() => {
    if (product) setForm(product);
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, id: product?.id || Date.now() });
    setForm({ name: "", price: "", category: "", stock: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-col">
          <label>
            Name<span style={{ color: "#f97316" }}>*</span>
          </label>
          <input
            type="text"
            placeholder="Name is Required"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div className="form-col">
          <label>
            Price<span style={{ color: "#f97316" }}>*</span>
          </label>
          <input
            type="number"
            placeholder="Price is Required"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-col">
          <label>
            Category<span style={{ color: "#f97316" }}>*</span>
          </label>
          <input
            type="text"
            placeholder="Category is Required"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
        </div>
        <div className="form-col">
          <label>Stock</label>
          <input
            type="number"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-col-full">
          <label>Description</label>
          <textarea
            placeholder="Optional"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
      </div>

      <div className="form-buttons">
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default ProductForm;



