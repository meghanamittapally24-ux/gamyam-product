import React, { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import productsData from "./data/products.json";
import { useDebounce } from "./hooks/useDebounce";

const App = () => {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("list"); // list or card
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setProducts(productsData);
  }, []);

  useEffect(() => {
    const filtered = productsData.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
    setProducts(filtered);
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  const handleSave = (product) => {
    const exists = products.find((p) => p.id === product.id);
    if (exists) {
      setProducts(products.map((p) => (p.id === product.id ? product : p)));
    } else {
      setProducts([...products, product]);
    }
    setEditingProduct(null);
  };

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const paginatedProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="header-title">
        <span className="orange">Gamyam</span>{" "}
        <span className="black">Products</span>
      </h1>
      <ProductForm
        product={editingProduct}
        onSave={handleSave}
        onCancel={() => setEditingProduct(null)}
      />
      <div className="search-toggle-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button
          onClick={() => setView(view === "list" ? "card" : "list")}
          className="toggle-button"
        >
          {view === "list" ? "Card View" : "List View"}
        </button>
      </div>
      {view === "list" ? (
        <ProductList products={paginatedProducts} onEdit={setEditingProduct} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} onEdit={setEditingProduct} />
          ))}
        </div>
      )}

    {totalPages > 1 && (
  <div className="mt-6 pagination">
    <button
      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
      disabled={currentPage === 1}
    >
      &lt;
    </button>

    <button
      onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
      disabled={currentPage === totalPages}
    >
      &gt;
    </button>
  </div>
)}

    </div>
  );
};

export default App;
