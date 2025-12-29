import React from "react";

const ProductList = ({ products, onEdit }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Name </th>
          <th>Price</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Description</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td className="cell-content">{p.name}</td>
            <td className="cell-content">₹{p.price}</td>
            <td className="cell-content">{p.category}</td>
            <td className="cell-content">{p.stock}</td>
            <td className="cell-content">{p.description}</td>            
            <td>
              <button onClick={() => onEdit(p)} className="edit-btn">Edit</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductList;
